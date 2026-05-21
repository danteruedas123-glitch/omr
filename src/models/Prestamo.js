const { DataTypes } = require('sequelize');
const sequelize = require('../config/sequelize');

const Prestamo = sequelize.define('Prestamo', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  libro_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  usuario_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  fecha_prestamo: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  fecha_devolucion_esp: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  fecha_devolucion_real: {
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
}, {
  tableName: 'prestamos',
  timestamps: true,
});

module.exports = Prestamo;
