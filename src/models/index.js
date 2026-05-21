const Autor = require('./Autor');
const Libro = require('./Libro');
const Usuario = require('./Usuario');
const Prestamo = require('./Prestamo');
const LibroAutor = require('./LibroAutor');

// Relaciones N:M entre Libros y Autores
Libro.belongsToMany(Autor, {
  through: LibroAutor,
  foreignKey: 'libro_id',
  otherKey: 'autor_id',
  as: 'autores',
});
Autor.belongsToMany(Libro, {
  through: LibroAutor,
  foreignKey: 'autor_id',
  otherKey: 'libro_id',
  as: 'libros',
});

// Relaciones N:1 para préstamos
Prestamo.belongsTo(Libro, { foreignKey: 'libro_id', as: 'libro' });
Libro.hasMany(Prestamo, { foreignKey: 'libro_id', as: 'prestamos' });

Prestamo.belongsTo(Usuario, { foreignKey: 'usuario_id', as: 'usuario' });
Usuario.hasMany(Prestamo, { foreignKey: 'usuario_id', as: 'prestamos' });

module.exports = {
  Autor,
  Libro,
  Usuario,
  Prestamo,
};
