

// Informações do estudante
// Nome completo:Emanuel Estevam de Oliveira Dutra
// Matrícula: 20230012850
// Turma: FRAMEWORKS MODERNOS PARA DESENVOLVIMENTO DE SISTEMAS WEB

const { createApp, ref, computed, onMounted } = Vue;

createApp({
    setup() {
        // Estado da aplicação
        const equipments = ref([]);
        const currentEquipment = ref({
            id: null,
            name: '',
            category: '',
            patrimonio: '',
            status: 'disponível'
        });
        const isEditing = ref(false);
        const filterCategory = ref('');
        const filterStatus = ref('');

        // Carregar dados do localStorage ao inicializar
        onMounted(() => {
            const savedEquipments = localStorage.getItem('equipments');
            if (savedEquipments) {
                equipments.value = JSON.parse(savedEquipments);
            }
        });

        // Salvar dados no localStorage sempre que a lista mudar
        const saveToLocalStorage = () => {
            localStorage.setItem('equipments', JSON.stringify(equipments.value));
        };

        // Computed: Validar se o formulário está preenchido corretamente
        const isFormValid = computed(() => {
            return currentEquipment.value.name.trim() !== '' && 
                   currentEquipment.value.category !== '' && 
                   currentEquipment.value.patrimonio.trim() !== '' && 
                   currentEquipment.value.status !== '';
        });

        // Computed: Lista filtrada
        const filteredEquipments = computed(() => {
            return equipments.value.filter(equipment => {
                const matchesCategory = filterCategory.value === '' || equipment.category === filterCategory.value;
                const matchesStatus = filterStatus.value === '' || equipment.status === filterStatus.value;
                return matchesCategory && matchesStatus;
            });
        });

        // Computed: Contadores
        const totalEquipments = computed(() => equipments.value.length);
        const availableCount = computed(() => equipments.value.filter(e => e.status === 'disponível').length);
        const borrowedCount = computed(() => equipments.value.filter(e => e.status === 'emprestado').length);

        // Métodos
        const generateId = () => {
            return Date.now().toString(36) + Math.random().toString(36).substring(2);
        };

        const resetForm = () => {
            currentEquipment.value = {
                id: null,
                name: '',
                category: '',
                patrimonio: '',
                status: 'disponível'
            };
            isEditing.value = false;
        };

        const saveEquipment = () => {
            if (!isFormValid.value) {
                alert('Por favor, preencha todos os campos obrigatórios.');
                return;
            }
            
            if (isEditing.value) {
                // Atualizar equipamento existente
                const index = equipments.value.findIndex(e => e.id === currentEquipment.value.id);
                if (index !== -1) {
                    equipments.value[index] = { ...currentEquipment.value };
                }
            } else {
                // Adicionar novo equipamento
                equipments.value.push({
                    ...currentEquipment.value,
                    id: generateId()
                });
            }
            
            saveToLocalStorage();
            resetForm();
        };

        const editEquipment = (equipment) => {
            currentEquipment.value = { ...equipment };
            isEditing.value = true;
            
            // Focar no primeiro campo do formulário para melhor acessibilidade
            setTimeout(() => {
                document.getElementById('name').focus();
            }, 100);
        };

        const cancelEdit = () => {
            resetForm();
        };

        const deleteEquipment = (id) => {
            if (window.confirm('Tem certeza que deseja remover este equipamento?')) {
                const index = equipments.value.findIndex(e => e.id === id);
                if (index !== -1) {
                    equipments.value.splice(index, 1);
                    saveToLocalStorage();
                }
            }
        };

        // Expor para o template
        return {
            equipments,
            currentEquipment,
            isEditing,
            filterCategory,
            filterStatus,
            isFormValid,
            filteredEquipments,
            totalEquipments,
            availableCount,
            borrowedCount,
            saveEquipment,
            editEquipment,
            cancelEdit,
            deleteEquipment
        };
    }
}).mount('#app');