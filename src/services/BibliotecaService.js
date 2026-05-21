const sequelize = require('../config/sequelize');
const { Autor, Libro, Usuario, Prestamo } = require('../models');

async function registrarLibro(libroData, autorIds) {
  return await sequelize.transaction(async (transaction) => {
    const [libro] = await Libro.findOrCreate({
      where: { isbn: libroData.isbn },
      defaults: libroData,
      transaction,
    });

    if (autorIds && autorIds.length > 0) {
      const autores = await Autor.findAll({ where: { id: autorIds }, transaction });
      await libro.setAutores(autores, { transaction });
    }

    return await Libro.findByPk(libro.id, {
      include: [{ model: Autor, as: 'autores' }],
      transaction,
    });
  });
}

async function listarLibrosActivos() {
  return await Libro.findAll({
    where: { activo: true },
    include: [{ model: Autor, as: 'autores' }],
    order: [['titulo', 'ASC']],
  });
}

async function registrarPrestamo(libroId, usuarioId, fechaDevolucionEsp) {
  return await sequelize.transaction(async (transaction) => {
    const libro = await Libro.findByPk(libroId, { transaction, lock: transaction.LOCK.UPDATE });
    if (!libro) {
      throw new Error('Libro no encontrado.');
    }
    if (!libro.activo) {
      throw new Error('El libro no está activo.');
    }
    if (libro.copias_disponibles <= 0) {
      throw new Error('No hay copias disponibles para este libro.');
    }

    const usuario = await Usuario.findByPk(usuarioId, { transaction });
    if (!usuario) {
      throw new Error('Usuario no encontrado.');
    }
    if (!usuario.activo) {
      throw new Error('El usuario no está activo.');
    }

    libro.copias_disponibles -= 1;
    await libro.save({ transaction });

    const prestamo = await Prestamo.create({
      libro_id: libro.id,
      usuario_id: usuario.id,
      fecha_prestamo: new Date().toISOString().slice(0, 10),
      fecha_devolucion_esp: fechaDevolucionEsp,
      fecha_devolucion_real: null,
    }, { transaction });

    return prestamo;
  });
}

async function registrarDevolucion(prestamoId, fechaDevolucionReal) {
  return await sequelize.transaction(async (transaction) => {
    const prestamo = await Prestamo.findByPk(prestamoId, {
      transaction,
      lock: transaction.LOCK.UPDATE,
      include: [{ model: Libro, as: 'libro' }, { model: Usuario, as: 'usuario' }],
    });
    if (!prestamo) {
      throw new Error('Préstamo no encontrado.');
    }
    if (prestamo.fecha_devolucion_real) {
      throw new Error('El préstamo ya fue devuelto.');
    }

    const libro = prestamo.libro;
    if (!libro) {
      throw new Error('Libro asociado no encontrado.');
    }

    libro.copias_disponibles += 1;
    await libro.save({ transaction });

    prestamo.fecha_devolucion_real = fechaDevolucionReal;
    await prestamo.save({ transaction });

    return prestamo;
  });
}

async function consultarPrestamosActivos() {
  return await Prestamo.findAll({
    where: { fecha_devolucion_real: null },
    include: [
      { model: Libro, as: 'libro' },
      { model: Usuario, as: 'usuario' },
    ],
    order: [['fecha_devolucion_esp', 'ASC']],
  });
}

module.exports = {
  registrarLibro,
  listarLibrosActivos,
  registrarPrestamo,
  registrarDevolucion,
  consultarPrestamosActivos,
};
