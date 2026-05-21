'use strict';

module.exports = {
  async up(queryInterface) {
    const now = new Date();

    await queryInterface.bulkInsert('autores', [
      { nombre: 'Gabriel', apellido: 'García Márquez', nacionalidad: 'Colombiana', createdAt: now, updatedAt: now },
      { nombre: 'Jorge Luis', apellido: 'Borges', nacionalidad: 'Argentina', createdAt: now, updatedAt: now },
      { nombre: 'Isabel', apellido: 'Allende', nacionalidad: 'Chilena', createdAt: now, updatedAt: now },
    ]);

    await queryInterface.bulkInsert('libros', [
      { titulo: 'Cien años de soledad', isbn: '978-0060883287', anio_publicacion: 1967, copias_disponibles: 3, activo: true, createdAt: now, updatedAt: now },
      { titulo: 'El amor en los tiempos del cólera', isbn: '978-0307389732', anio_publicacion: 1985, copias_disponibles: 2, activo: true, createdAt: now, updatedAt: now },
      { titulo: 'Ficciones', isbn: '978-0802130303', anio_publicacion: 1944, copias_disponibles: 4, activo: true, createdAt: now, updatedAt: now },
      { titulo: 'El Aleph', isbn: '978-0140286809', anio_publicacion: 1949, copias_disponibles: 2, activo: true, createdAt: now, updatedAt: now },
      { titulo: 'La casa de los espíritus', isbn: '978-0553383805', anio_publicacion: 1982, copias_disponibles: 1, activo: true, createdAt: now, updatedAt: now },
    ]);

    await queryInterface.bulkInsert('libro_autores', [
      { libro_id: 1, autor_id: 1 },
      { libro_id: 2, autor_id: 1 },
      { libro_id: 3, autor_id: 2 },
      { libro_id: 4, autor_id: 2 },
      { libro_id: 5, autor_id: 3 },
    ]);

    await queryInterface.bulkInsert('usuarios', [
      { nombre: 'Ana Sofía Ramos', email: 'ana.ramos@email.com', activo: true, createdAt: now, updatedAt: now },
      { nombre: 'Carlos Martínez', email: 'carlos.martinez@email.com', activo: true, createdAt: now, updatedAt: now },
    ]);

    await queryInterface.bulkInsert('prestamos', [
      {
        libro_id: 1,
        usuario_id: 1,
        fecha_prestamo: '2024-05-01',
        fecha_devolucion_esp: '2024-05-15',
        fecha_devolucion_real: null,
        createdAt: now,
        updatedAt: now,
      },
      {
        libro_id: 3,
        usuario_id: 2,
        fecha_prestamo: '2024-04-20',
        fecha_devolucion_esp: '2024-05-04',
        fecha_devolucion_real: '2024-05-03',
        createdAt: now,
        updatedAt: now,
      },
    ]);

    await queryInterface.sequelize.query(
      `UPDATE libros SET copias_disponibles = copias_disponibles - 1 WHERE id = 1`
    );
  },

  async down(queryInterface) {
    await queryInterface.bulkDelete('prestamos', null, {});
    await queryInterface.bulkDelete('libro_autores', null, {});
    await queryInterface.bulkDelete('libros', null, {});
    await queryInterface.bulkDelete('usuarios', null, {});
    await queryInterface.bulkDelete('autores', null, {});
  },
};
