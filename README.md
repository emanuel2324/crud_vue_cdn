# Catálogo de Empréstimo de Equipamentos

Este projeto é um sistema web simples para cadastro, edição, remoção e filtragem de equipamentos, utilizando Vue.js 3 (via CDN) e armazenamento local (localStorage).

## Funcionalidades
- Adicionar novos equipamentos com nome, categoria, número de patrimônio e status (disponível/emprestado)
- Editar e remover equipamentos
- Filtrar equipamentos por categoria e status
- Contadores automáticos de total, disponíveis e emprestados
- Dados persistidos no navegador (localStorage)
- Interface responsiva e moderna

## Estrutura dos arquivos
- `index.html`: Página principal com o template Vue e estrutura do sistema
- `main.js`: Lógica do Vue.js para manipulação dos dados e interação com o template
- `style.css`: Estilos visuais do sistema

## Como usar
1. Abra o arquivo `index.html` em um navegador moderno (Google Chrome, Edge, Firefox, etc.)
2. Utilize o formulário para cadastrar equipamentos
3. Edite ou remova equipamentos usando os botões na tabela
4. Use os filtros para visualizar apenas os equipamentos desejados

## Observações
- Não é necessário instalar nada, basta abrir o `index.html`
- Os dados ficam salvos apenas no navegador utilizado (localStorage)
- O sistema utiliza Vue 3 via CDN, sem build ou dependências externas

