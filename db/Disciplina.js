const { DataTypes } = require('sequelize');
const sequelize = require('./sequelize');

const Disciplina = sequelize.define('Disciplina', {
    nome: {
        type: DataTypes.STRING(255),
        allowNull: false,
        unique: true
    },
    semestre: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    status: {
        type: DataTypes.ENUM('concluída', 'em andamento', 'pendente'),
        allowNull: false,
        defaultValue: 'pendente'
    }
}, {
    freezeTableName: true
});

module.exports = Disciplina;