## 🚀 Portfólio Acadêmico da Laís

[](https://opensource.org/licenses/MIT)
[](https://www.google.com/search?q=)
[](https://nodejs.org/)
[](https://ejs.co/)

> Um portfólio acadêmico dinâmico e responsivo, construído como um projeto prático para consolidar conhecimentos em Fullstack JavaScript (Node.js/Express) e manipulação de dados.

-----

### 🌟 Visão Geral

Este projeto é um **Portfólio Acadêmico** que visa demonstrar proficiência na criação de um servidor web robusto e na renderização de conteúdo dinâmico.

O foco foi no aprendizado e na aplicação de:

  * **Estrutura RESTful:** Organização de rotas.
  * **CRUD Básico:** Implementação de `GET`, `POST`, `PUT` e `DELETE` para gestão de projetos.
  * **Motor de Templates (EJS):** Injeção de dados (variáveis, arrays, objetos) no HTML.
  * **Design Profissional:** Aplicação de um **Dark Theme** moderno (Paleta Tech & Codificação).

### 🛠️ Tecnologias Utilizadas

  * **Backend:** Node.js, Express
  * **Templates:** EJS (Embedded JavaScript)
  * **Estilização:** CSS3 puro, CSS Grid, Media Queries (Responsividade)
  * **Ícones:** Font Awesome (via CDN)
  * **Controle de Versão:** Git

-----

### ⚙️ Instalação e Execução

Siga os passos abaixo para configurar e rodar o projeto em sua máquina local.

#### 1\. Clonar o Repositório

```bash
git clone https://github.com/lais-zanardi/portfolio-academico
cd portfolio-academico
```

#### 2\. Instalar Dependências

Este projeto requer Node.js e NPM instalados.

```bash
npm install
```

#### 3\. Executar a Aplicação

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

-----

### 🗺️ Estrutura de Rotas e Funcionalidades

| Rota | Método HTTP | Finalidade |
| :--- | :--- | :--- |
| `/` | `GET` | Página Inicial e boas-vindas. |
| `/sobre` | `GET` | Informações pessoais (demonstração de objeto). |
| `/disciplinas` | `GET` | Lista de disciplinas agrupadas por semestre e status. |
| `/projetos` | `GET` | Exibição de todos os projetos (Lista de objetos). |
| `/projetos/novo` | `GET` | Formulário para adicionar novo projeto. |
| `/projetos` | `POST` | Criação de novo projeto (CREATE). |
| `/projetos/:id/editar` | `GET` | Formulário preenchido para edição. |
| `/projetos/:id` | `PUT` | Atualização de projeto existente (UPDATE). |
| `/projetos/:id` | `DELETE` | Exclusão de projeto (DELETE). |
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