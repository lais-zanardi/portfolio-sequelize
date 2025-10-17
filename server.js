const express = require('express');
const app = express();
const PORT = 3000;

const methodOverride = require('method-override');
app.use(methodOverride('_method'));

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
    res.render('index', { 
        pageTitle: 'Home',
        projetos: projetos, 
        currentPage: 'home' 
    });
});

app.get('/sobre', (req, res) => {
     res.render('sobre', { pageTitle: 'Sobre Mim' });
});

app.get('/disciplinas', (req, res) => {
   const disciplinasAgrupadas = disciplinas.reduce((acc, disciplina) => {
        const semestreKey = disciplina.semestre;
        if (!acc[semestreKey]) {
            acc[semestreKey] = [];
        }
        acc[semestreKey].push(disciplina);
        
        return acc;
    }, {});

    res.render('disciplinas', { 
        semestresAgrupados: disciplinasAgrupadas,
        totalDisciplinas: disciplinas.length,
        pageTitle: 'Minhas Disciplinas'
    });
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
        res.render('form_editor_projeto', { pageTitle: `Editar: ${projeto.titulo}`, projeto });
    } else {
        res.status(404).send('Projeto não encontrado.');
    }
});

app.get('/contato', (req, res) => {
    const contatoInfo = {
        email: "zanardilais@gmail.com",
        linkedin: "https://www.linkedin.com/in/lais-zanardi-inocencio/",
        telefone: "(17) 98194-5090" 
    };
    
    res.render('contato', { 
        pageTitle: 'Contato',
        contato: contatoInfo
    });
});

app.get('/dashboard', (req, res) => {
    // CÁLCULO DAS ESTATÍSTICAS
    // Total de disciplinas
    const totalDisciplinas = disciplinas.length;

    // Conta disciplinas concluídas
    const disciplinasConcluidasCount = disciplinas.filter(disc => disc.status === 'concluída').length;

    // Calcula a Porcentagem de Disciplinas Concluídas
    const percentualConcluidas = totalDisciplinas > 0 
        ? Math.round((disciplinasConcluidasCount / totalDisciplinas) * 100) 
        : 0; 

    // Número de projetos concluídos 
    const projetosConcluidos = projetos.length; 

    // Tecnologias mais usadas
    const tecnologiaContagem = projetos.reduce((acc, projeto) => {
        const techs = projeto.tecnologia.split(',').map(t => t.trim());
        techs.forEach(tech => {
            if (tech) {
                acc[tech] = (acc[tech] || 0) + 1;
            }
        });
        return acc;
    }, {});
    
    const tecnologiasMaisUsadas = Object.entries(tecnologiaContagem)
        .sort(([, a], [, b]) => b - a) 
        .map(([tech, count]) => `${tech} (${count} projetos)`);

    res.render('dashboard', { 
        pageTitle: 'Dashboard | Estatísticas',
        stats: {
            percentualConcluidas: percentualConcluidas,
            concluidasCount: disciplinasConcluidasCount,
            totalDisciplinas: totalDisciplinas, 
            
            projetosConcluidos: projetosConcluidos,
            tecnologiasMaisUsadas: tecnologiasMaisUsadas.slice(0, 5)
        }
    });
});


// ROTAS: POST, PUT E DELETE

app.post('/projetos', (req, res) => {
    const novoProjeto = {
        id: nextId++, 
        titulo: req.body.titulo,
        descricao: req.body.descricao,
        tecnologia: req.body.tecnologia,
        link: req.body.link,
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
            link: req.body.link || projetos[index].link,
        };

        console.log(`[PUT] Projeto atualizado: ${projetos[index].titulo}`);
        res.redirect('/projetos');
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
        res.redirect('/projetos'); 
    } else {
        res.status(404).send('Projeto não encontrado para exclusão.');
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
    { nome: "Modelagem de Banco de Dados", semestre: 1, status: "concluída" },
    { nome: "Desenvolvimento Web I", semestre: 1, status: "concluída" },
    { nome: "Algoritmo e Lógica de Programação", semestre: 1, status: "concluída" },
    { nome: "Engenharia de Software I", semestre: 1, status: "concluída" },
    { nome: "Design Digital", semestre: 1, status: "concluída" },
    { nome: "Sistemas Operacionais e Redes de Computadores", semestre: 1, status: "concluída" },
    
    //  2º Semestre 
    { nome: "Banco de Dados Relacional", semestre: 2, status: "em andamento" },
    { nome: "Desenvolvimento Web II", semestre: 2, status: "em andamento" },
    { nome: "Técnicas de Programação I", semestre: 2, status: "em andamento" },
    { nome: "Engenharia de Software II", semestre: 2, status: "em andamento" },
    { nome: "Estrutura de Dados", semestre: 2, status: "em andamento" },
    { nome: "Matemática para Computação", semestre: 2, status: "em andamento" },
    
    // 3º Semestre 
    { nome: "Banco de Dados Não-Relacional", semestre: 3, status: "pendente" },
    { nome: "Desenvolvimento Web III", semestre: 3, status: "pendente" },
    { nome: "Técnicas de Programação II", semestre: 3, status: "pendente" },
    { nome: "Gestão Ágil de Projetos de Software", semestre: 3, status: "pendente" },
    { nome: "Interação Humano Computador", semestre: 3, status: "pendente" },
    { nome: "Álgebra Linear", semestre: 3, status: "pendente" },
    { nome: "Inglês I", semestre: 3, status: "pendente" },

    // 4º Semestre
    { nome: "Integração e Entrega Contínua", semestre: 4, status: "pendente" },
    { nome: "Laboratório de Des. Web", semestre: 4, status: "pendente" },
    { nome: "Programação para Dispositivos Móveis I", semestre: 4, status: "pendente" },
    { nome: "Internet das Coisas e Aplicações", semestre: 4, status: "pendente" },
    { nome: "Experiência do Usuário", semestre: 4, status: "pendente" },
    { nome: "Estatística Aplicada", semestre: 4, status: "pendente" },
    { nome: "Inglês II", semestre: 4, status: "pendente" },
    
    // 5º Semestre
    { nome: "Segurança no Desenvolvimento de Aplicações", semestre: 5, status: "pendente" },
    { nome: "Lab. de Des. p/ Dispositivos Móveis", semestre: 5, status: "pendente" },
    { nome: "Programação para Dispositivos Móveis II", semestre: 5, status: "pendente" },
    { nome: "Aprendizagem de Máquina", semestre: 5, status: "pendente" },
    { nome: "Computação em Nuvem I", semestre: 5, status: "pendente" },
    { nome: "Fundamento da Redação Técnica", semestre: 5, status: "pendente" },
    { nome: "Inglês III", semestre: 5, status: "pendente" },
    
    // 6º Semestre 
    { nome: "Mineração de Dados (R)", semestre: 6, status: "pendente" },
    { nome: "Lab. de Des. Multiplataforma", semestre: 6, status: "pendente" },
    { nome: "Qualidade e Teste de Software", semestre: 6, status: "pendente" },
    { nome: "Processamento de Linguagem Natural (R)", semestre: 6, status: "pendente" },
    { nome: "Computação em Nuvem II (R)", semestre: 6, status: "pendente" },
    { nome: "Ética Profissional e Patente", semestre: 6, status: "pendente" },
    { nome: "Inglês IV", semestre: 6, status: "pendente" }
];

// Projetos 
let projetos = [
    { 
        id: 1, 
        titulo: "Plataforma de Análise do Comércio Exterior Paulista", 
        descricao: "Projeto acadêmico foi desenvolvido em equipe, conta com uma plataforma web interativa que analisa e visualiza o desempenho dos municípios do estado de São Paulo no comércio exterior, utilizando dados abertos do Ministério do Desenvolvimento, Indústria, Comércio e Serviços. Como parte do dev team, atuei na prototipagem do site e no desenvolvimento de gráficos interativos para visualização de dados. Fui também responsável por tornar a página de gráficos responsiva, garantindo uma boa experiência em diferentes dispositivos.", 
        tecnologia: "Python, Flask, Google Colab, Figma, HTML5, CSS3, Git",
        link: "https://github.com/arthur-oliver/API-Crows" 
    },
    { 
        id: 2, 
        titulo: "Plataforma de Gestão Integrada", 
        descricao: "Atuando como Product Owner (PO), liderei o desenvolvimento de uma Plataforma de Gestão Integrada para resolver o problema crítico da fragmentação operacional. O objetivo do produto foi criar um sistema unificado, centralizado e intuitivo para padronizar o fluxo de trabalho. Trabalhei diretamente na definição da visão do produto, priorização do backlog e gestão de stakeholders, garantindo que a solução entregasse o máximo valor de negócio.", 
        tecnologia: "Typescript, React, Javascript, Tailwind CSS, Git, Figma, Vertabelo, MySQL",
        link: "https://github.com/gustasvos/kingfisher-fatec-api"
    },
];
let nextId = 3;
