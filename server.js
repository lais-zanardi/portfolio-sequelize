const express = require('express');
const app = express();
const PORT = 3000;

// Configura EJS
app.set('view engine', 'ejs');
app.set('views', './views');

// Configura arquivos estáticos
app.use(express.static('public'));

// Habilita body-parser para processar dados de formulários
app.use(express.urlencoded({ extended: true })); 

// Middleware para processar JSON
app.use(express.json()); 

// ROTAS: GET
app.get('/', (req, res) => {
     res.render('index', { pageTitle: 'Home' });
});

app.get('/sobre', (req, res) => {
     res.render('sobre', { pageTitle: 'Sobre Mim' });
});

app.get('/disciplinas', (req, res) => {
    res.render('disciplinas', { pageTitle: 'Disciplinas' });
});

app.get('/projetos', (req, res) => {
    res.render('projetos', { listaProjetos: projetos, pageTitle: 'Meus Projetos' });
});

app.get('/projetos/novo', (req, res) => {
    res.render('form_novo_projeto', { pageTitle: 'Novo Projeto' });
});

app.get('/projetos/:id/editar', (req, res) => {
    const id = parseInt(req.params.id);
    const projeto = projetos.find(p => p.id === id);

    if (projeto) {
        // Renderiza o formulário de edição com os dados atuais do projeto
        res.render('form_editar_projeto', { pageTitle: `Editar: ${projeto.titulo}`, projeto });
    } else {
        res.status(404).send('Projeto não encontrado.');
    }
});

app.get('/contato', (req, res) => {
    res.render('contato', { pageTitle: 'Contato' });
});

app.get('/dashboard', (req, res) => {
    res.render('dashboard', { pageTitle: 'Dashboard Admin', listaProjetos: projetos });
});


// ROTAS: POST, PUT E DELETE

app.post('/projetos', (req, res) => {
    const novoProjeto = {
        id: nextId++, 
        titulo: req.body.titulo,
        descricao: req.body.descricao,
        tecnologia: req.body.tecnologia,
    };

    projetos.push(novoProjeto);
    console.log(`[POST] Projeto criado: ${novoProjeto.titulo}`);
    res.redirect('/projetos');
});

app.put('/projetos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = projetos.findIndex(p => p.id === id);

    if (index !== -1) {
        projetos[index] = {
            ...projetos[index],
            titulo: req.body.titulo || projetos[index].titulo,
            descricao: req.body.descricao || projetos[index].descricao,
            tecnologia: req.body.tecnologia || projetos[index].tecnologia,
        };

        console.log(`[PUT] Projeto atualizado: ${projetos[index].titulo}`);
        res.status(200).json({ message: 'Projeto atualizado com sucesso!', projeto: projetos[index] });
    } else {
        res.status(404).json({ error: 'Projeto não encontrado para atualização.' });
    }
});

app.delete('/projetos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const initialLength = projetos.length;

    projetos = projetos.filter(p => p.id !== id);

    if (projetos.length < initialLength) {
        console.log(`[DELETE] Projeto deletado com ID: ${id}`);
        res.status(204).send(); 
    } else {
        res.status(404).json({ error: 'Projeto não encontrado para exclusão.' });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});

const dadosEstudante = { 
    nome: "Laís Zanardi Inocêncio", 
    curso: "Desenvolvimento de Software Multiplataforma", 
    instituicao: "FATEC São José dos Campos (Prof. Jessen Vidal)", 
    anoIngresso: 2025 };

// Disciplinas
const disciplinas = [
    // 1º Semestre
    "Modelagem de Banco de Dados",
    "Desenvolvimento Web I",
    "Algoritmo e Lógica de Programação",
    "Engenharia de Software I",
    "Design Digital",
    "Sistemas Operacionais e Redes de Computadores",
    
    // 2º Semestre
    "Banco de Dados Relacional",
    "Desenvolvimento Web II",
    "Técnicas de Programação I",
    "Engenharia de Software II",
    "Estrutura de Dados",
    "Matemática para Computação",
    
    // 3º Semestre
    "Banco de Dados Não-Relacional",
    "Desenvolvimento Web III",
    "Técnicas de Programação II",
    "Gestão Ágil de Projetos de Software",
    "Interação Humano Computador",
    "Álgebra Linear",
    "Inglês I",
    
    // 4º Semestre
    "Integração e Entrega Contínua",
    "Laboratório de Des. Web",
    "Programação para Dispositivos Móveis I",
    "Internet das Coisas e Aplicações",
    "Experiência do Usuário",
    "Estatística Aplicada",
    "Inglês II",
    
    // 5º Semestre
    "Segurança no Desenvolvimento de Aplicações",
    "Lab. de Des. p/ Dispositivos Móveis",
    "Programação para Dispositivos Móveis II",
    "Aprendizagem de Máquina",
    "Computação em Nuvem I",
    "Fundamento da Redação Técnica",
    "Inglês III",
    
    // 6º Semestre
    "Mineração de Dados (R)",
    "Lab. de Des. Multiplataforma",
    "Qualidade e Teste de Software",
    "Processamento de Linguagem Natural (R)",
    "Computação em Nuvem II (R)",
    "Ética Profissional e Patente",
    "Inglês IV"
];

// Projetos 
let projetos = [
    { 
        id: 1, 
        titulo: "Portfólio lais.dev", 
        descricao: "Meu novo portfólio minimalista.", 
        tecnologia: "React, Tailwind" 
    },
    { 
        id: 2, 
        titulo: "App de Tarefas", 
        descricao: "Um gerenciador de tarefas simples com Node.js.", 
        tecnologia: "Node.js, EJS, SQLite" 
    },
];
let nextId = 3;
