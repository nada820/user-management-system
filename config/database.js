const {sequelize} = require ("sequelize");

const sequelize = new sequelize ("wit", "postgres", "Fahoma2024!", { 
    host: "localhost",
    dialect: "postgres"
});

module.exports = sequelize;
