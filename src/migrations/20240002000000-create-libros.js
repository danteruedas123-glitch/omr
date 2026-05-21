'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('libros', {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
      },
      titulo: {
        type: Sequelize.STRING(250),
        allowNull: false,
      },
      isbn: {
        type: Sequelize.STRING(30),
        allowNull: false,
        unique: true,
      },
      anio_publicacion: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      copias_disponibles: {
        type: Sequelize.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      activo: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },
      createdAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      updatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable('libros');
  },
};
