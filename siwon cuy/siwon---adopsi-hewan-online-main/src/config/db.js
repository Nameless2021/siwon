// config/db.js
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('adopsi_hewan', 'root', '', {
  host: 'localhost',
  dialect: 'mysql',
});

module.exports = sequelize;
