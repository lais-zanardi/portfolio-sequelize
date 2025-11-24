const express = require('express');
const app = express();
const PORT = 3000;

const methodOverride = require('method-override');
app.use(methodOverride('_method'));

app.set('view engine', 'ejs');
app.set('views', './views');
app.use(express.static('public'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const sequelize = require('./db/sequelize');
const Projeto = require('./db/Projeto');
const Disciplina = require('./db/Disciplina');

const dadosEstudante = { 
    nome: "Laís Zanardi Inocêncio", 
    curso: "Desenvolvimento de Software Multiplataforma", 
    instituicao: "FATEC São José dos Campos (Prof. Jessen Vidal)", 
    anoIngresso: 2025 
};

// ROTAS GET
app.get('/', async (req, res) => {
    console.log("[GET /] Requisição recebida");
    
    try { 
        const projetos = await Projeto.findAll({ limit: 3, order: [['id', 'DESC']] });
        console.log("[GET /] Projetos encontrados (3):", projetos.map(p => p.titulo));

        res.render('index', { pageTitle: 'Home', projetos, currentPage: 'home' });
    } catch(err) { 
        console.error("[GET /] ERRO:", err);
        res.status(500).send("Erro ao carregar a página inicial.");
    }
});

app.get('/projetos', async (req, res) => {
    console.log("[GET /projetos] Requisição recebida");

    try { 
        const listaProjetos = await Projeto.findAll({ order: [['id', 'DESC']] });
        console.log(`[GET /projetos] Total encontrados: ${listaProjetos.length}`);

        res.render('projetos', { listaProjetos, pageTitle: 'Meus Projetos' });
    } catch(err) { 
        console.error("[GET /projetos] ERRO:", err);
        res.status(500).send("Erro ao carregar projetos.");
    }
});

app.get('/projetos/:id/editar', async (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`[GET /projetos/${id}/editar] ID recebido:`, id);

    try {
        const projeto = await Projeto.findByPk(id);
        console.log(`[GET /projetos/${id}/editar] Projeto encontrado:`, projeto ? projeto.titulo : "NÃO ENCONTRADO");

        if (projeto) {
            res.render('form_editor_projeto', {
                pageTitle: `Editar: ${projeto.titulo}`,
                projeto
            });
        } else {
            res.status(404).send('Projeto não encontrado.');
        }

    } catch (err) {
        console.error(`[GET /projetos/${id}/editar] ERRO:`, err);
        res.status(500).send("Erro ao buscar projeto para edição.");
    }
});

app.get('/disciplinas', async (req, res) => {
    try {
        const disciplinas = await Disciplina.findAll();
        const totalDisciplinas = disciplinas.length;

        console.log("[GET /disciplinas] Total:", totalDisciplinas);
 const semestresAgrupados = {};

    disciplinas.forEach(d => {
        const semestre = d.semestre;
        if (!semestresAgrupados[semestre]) {
            semestresAgrupados[semestre] = [];
        }
        semestresAgrupados[semestre].push(d);
    });
    
        res.render('disciplinas', { 
            semestresAgrupados, 
            totalDisciplinas,
            pageTitle: "Minhas Disciplinas" 
        });

        


    } catch (err) {
        console.error("[GET /disciplinas] ERRO:", err);
        res.status(500).send("Erro ao carregar disciplinas.");
    }
});


// ROTA POST

app.post('/projetos', async (req, res) => {
    console.log("[POST /projetos] Body recebido:", req.body);

    try {
        const novoProjeto = await Projeto.create(req.body);

        console.log("[POST /projetos] Projeto criado:");
        console.log("  ID:", novoProjeto.id);
        console.log("  Título:", novoProjeto.titulo);

        res.redirect('/projetos');
    } catch (error) {
        console.error("[POST /projetos] ERRO ao criar projeto:", error);
        res.status(400).send('Erro ao salvar projeto: ' + error.message);
    }
});

// ROTA PUT
app.put('/projetos/:id', async (req, res) => {
    const id = parseInt(req.params.id);
    console.log(`[PUT /projetos/${id}] Body recebido:`, req.body);

    try {
        const projeto = await Projeto.findByPk(id);

        if (!projeto) {
            console.log(`[PUT] Projeto ${id} não encontrado.`);
            return res.status(404).send("Projeto não encontrado.");
        }

        await projeto.update(req.body);
        console.log(`[PUT] Projeto ${id} atualizado com sucesso.`);

        res.redirect('/projetos');
    } catch (error) {
        console.error("[PUT] Erro ao atualizar projeto:", error);
        res.status(500).send("Erro ao atualizar projeto.");
    }
});

// ROTA DELETE
app.delete('/projetos/:id', async (req, res) => {
    const id = parseInt(req.params.id);

    console.log(`[DELETE] Projeto ID recebido: ${id}`);

    try {
        const projeto = await Projeto.findByPk(id);

        if (!projeto) {
            console.log(`[DELETE] Projeto ${id} NÃO encontrado`);
            return res.status(404).send("Projeto não encontrado.");
        }

        await projeto.destroy();
        console.log(`[DELETE] Projeto ${id} removido.`);

        res.redirect('/projetos');

    } catch (error) {
        console.error('[DELETE] Erro ao excluir projeto:', error);
        res.status(500).send("Erro ao excluir projeto.");
    }
});


// =======================================================
// === SEEDER ===
// =======================================================

async function seedDatabase() {
    console.log("[SEED] Iniciando seed do banco...");

    const disciplinaCount = await Disciplina.count();
    console.log(`[SEED] Disciplinas existentes: ${disciplinaCount}`);

    if (disciplinaCount === 0) {
        console.log("[SEED] Inserindo disciplinas padrão...");
        await Disciplina.bulkCreate(disciplinasIniciais);
    }

    const projetoCount = await Projeto.count();
    console.log(`[SEED] Projetos existentes: ${projetoCount}`);

    if (projetoCount === 0) {
        console.log("[SEED] Inserindo projetos padrão...");
        await Projeto.bulkCreate(projetosIniciais);
    }

    console.log("[SEED] Finalizado.");
}

// =======================================================
// === INIT APP ===
// =======================================================

async function initApp() {
    console.log("[INIT] Iniciando aplicação...");

    try {
        await sequelize.authenticate();
        console.log("[INIT] Conexão MySQL OK.");

        await sequelize.sync({ alter: true });
        console.log("[INIT] Modelos sincronizados.");

        await seedDatabase();

        app.listen(PORT, () => {
            console.log(`Servidor rodando em http://localhost:${PORT}`);
        });

    } catch (error) {
        console.error('[INIT] ERRO:', error.message);
        console.error('Verifique o MySQL e o arquivo db/sequelize.js.');
    }
}

initApp();
