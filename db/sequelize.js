const { Sequelize } = require('sequelize');


const sequelize = new Sequelize(
    'portfolio_db',
    'root', 
    'fatec',
    {
        host: 'localhost',
        dialect: 'mysql',
        logging: false,   
        pool: {
            max: 5,
            min: 0,
            acquire: 30000,
            idle: 10000
        },
        define: {
            freezeTableName: true,
            underscored: true
        }
    }
);

module.exports = sequelize;