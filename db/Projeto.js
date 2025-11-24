const { DataTypes } = require('sequelize');
const sequelize = require('./sequelize');

const Projeto = sequelize.define('Projeto', {
    titulo: {
        type: DataTypes.STRING(255),
        allowNull: false
    },
    descricao: {
        type: DataTypes.TEXT,
        allowNull: false
    },
    tecnologia: {
        type: DataTypes.STRING(500),
        allowNull: false,
        validate: {
            notEmpty: true 
        }
    },
    link: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
            isUrl: true 
        }
    }
}, {
    freezeTableName: true 
});

module.exports = Projeto;