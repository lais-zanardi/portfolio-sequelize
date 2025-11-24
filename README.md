## 🚀 Portfólio Acadêmico da Laís

[](https://opensource.org/licenses/MIT)
[](https://www.google.com/search?q=)
[](https://nodejs.org/)
[](https://ejs.co/)
[](https://sequelize.org/)

> Um portfólio acadêmico dinâmico e responsivo, construído como um projeto prático para consolidar conhecimentos em Fullstack JavaScript (Node.js/Express) e manipulação de dados.

-----

### 🌟 Visão Geral

Este projeto é um **Portfólio Acadêmico** que visa demonstrar proficiência na criação de um servidor web robusto e na **persitência de dados em ambiente relacional**.

O foco foi no aprendizado e na aplicação de:

  * **Estrutura RESTful:** Organização de rotas.
  * **Persistência de Dados (ORM):** Utilização do **Sequelize** para gerenciar a conexão e o CRUD no MySQL.
  * **CRUD Básico:** Implementação de `GET`, `POST`, `PUT` e `DELETE` para gestão de projetos.
  * **Motor de Templates (EJS):** Injeção de dados (variáveis, arrays, objetos) no HTML.
  * **Design Profissional:** Aplicação de um **Dark Theme** moderno (Paleta Tech & Codificação).

### 🛠️ Tecnologias Utilizadas

  * **Backend:** Node.js, Express, **Sequelize**
  * **Banco de Dados:** **MySQL**
  * **Templates:** EJS (Embedded JavaScript)
  * **Estilização:** CSS3 puro, CSS Grid, Media Queries (Responsividade)
  * **Ícones:** Font Awesome (via CDN)
  * **Controle de Versão:** Git

-----

### ⚙️ Instalação e Execução

Siga os passos abaixo para configurar e rodar o projeto em sua máquina local.

#### 1\. Pré-requisitos

Certifique-se de ter o **Node.js**, **NPM** e um **servidor MySQL** instalados e configurados localmente.

#### 2\. Clonar o Repositório

```bash
git clone https://github.com/lais-zanardi/portfolio-sequelize.git
cd portfolio-sequelize
````

#### 3\. Configurar o Banco de Dados

1.  Crie um banco de dados vazio no seu MySQL (Ex: `portfolio_db`).
2.  Atualize o arquivo **`db/sequelize.js`** com suas credenciais de acesso ao MySQL (nome do banco, usuário e senha).

#### 4\. Instalar Dependências

```bash
npm install
```

#### 5\. Executar a Aplicação

Para rodar a aplicação em modo de desenvolvimento (usando `node`):

```bash
npm start
```

Se você instalou o `nodemon` para desenvolvimento:

```bash
npm run dev
```

Acesse a aplicação no seu navegador:
[http://localhost:3000](https://www.google.com/search?q=http://localhost:3000)

> **Observação:** O Sequelize irá sincronizar (criar as tabelas) e popular o banco de dados automaticamente na primeira execução.

-----

### 🗺️ Estrutura de Rotas e Funcionalidades

| Rota | Método HTTP | Finalidade |
| :--- | :--- | :--- |
| `/` | `GET` | Página Inicial e boas-vindas. |
| `/sobre` | `GET` | Informações pessoais (demonstração de objeto). |
| `/disciplinas` | `GET` | Lista de disciplinas agrupadas por semestre e status. |
| `/projetos` | `GET` | Exibição de todos os projetos (Lista persistida no MySQL). |
| `/projetos/novo` | `GET` | Formulário para adicionar novo projeto. |
| `/projetos` | `POST` | Criação de novo projeto (CREATE). |
| `/projetos/:id/editar` | `GET` | Formulário preenchido para edição. |
| `/projetos/:id` | `PUT` | Atualização de projeto existente (UPDATE, requer `?_method=PUT`). |
| `/projetos/:id` | `DELETE` | Exclusão de projeto (DELETE, requer `?_method=DELETE`). |
| `/contato` | `GET` | Informações de contato e links sociais. |
| `/dashboard` | `GET` | Estatísticas do portfólio (e.g., % de disciplinas concluídas). |

-----

### 🤝 Contribuições

Este é um projeto acadêmico focado na prática de Node.js. Sinta-se à vontade para inspecionar o código, sugerir melhorias na estrutura de arquivos ou na sintaxe do JavaScript.

-----

### 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](https://www.google.com/search?q=LICENSE) para mais detalhes.

-----

*Desenvolvido por Laís Zanardi Inocêncio* 🌼