const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Libro = sequelize.define('Libro', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  titulo: {
    type: DataTypes.STRING(250),
    allowNull: false,
  },
  isbn: {
    type: DataTypes.STRING(30),
    allowNull: false,
    unique: true,
  },
  anio_publicacion: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 0,
    },
  },
  copias_disponibles: {
    type: DataTypes.INTEGER,
    allowNull: false,
    defaultValue: 0,
    validate: {
      min: 0,
    },
  },
  activo: {
    type: DataTypes.BOOLEAN,
    allowNull: false,
    defaultValue: true,
  },
}, {
  tableName: 'libros',
  timestamps: true,
});

module.exports = Libro;
