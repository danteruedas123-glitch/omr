const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const LibroAutor = sequelize.define('LibroAutor', {
  libro_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
  },
  autor_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
    primaryKey: true,
  },
}, {
  tableName: 'libro_autores',
  timestamps: false,
});

module.exports = LibroAutor;
