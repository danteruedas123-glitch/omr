const sequelize = require('./config/sequelize');
require('./models/index');   // registra las asociaciones
const {
  registrarLibro,
  listarLibrosActivos,
  registrarPrestamo,
  registrarDevolucion,
  consultarPrestamosActivos,
} = require('./services/BibliotecaService');

async function main() {
  await sequelize.authenticate();
  console.log('✅ Conexión a la base de datos establecida.\n');

  // ── 1. Registrar un libro nuevo con un autor ────────────────────────────────
  console.log('── R4-1: Registrar libro ──────────────────────────────────');
  const nuevoLibro = await registrarLibro(
    { titulo: 'Rayuela', isbn: '978-0394752846', anio_publicacion: 1963, copias_disponibles: 2 },
    [2]  // Borges (solo como demo; en la vida real sería Cortázar)
  );
  console.log('Libro creado:', nuevoLibro.titulo, '| Autores:', nuevoLibro.autores.map(a => a.apellido));

  // ── 2. Listar libros activos con autores ────────────────────────────────────
  console.log('\n── R4-2: Libros activos ───────────────────────────────────');
  const libros = await listarLibrosActivos();
  libros.forEach(l => {
    const autores = l.autores.map(a => `${a.nombre} ${a.apellido}`).join(', ');
    console.log(`  [${l.id}] ${l.titulo} | Copias: ${l.copias_disponibles} | Autores: ${autores}`);
  });

  // ── 3. Registrar un préstamo ────────────────────────────────────────────────
  console.log('── R4-3: Registrar préstamo ───────────────────────────────────');
  const prestamo = await registrarPrestamo(nuevoLibro.id, 1, '2024-06-30');
  console.log(`Préstamo #${prestamo.id} creado para libro_id=${prestamo.libro_id}`);

  // ── 4. Registrar devolución ─────────────────────────────────────────────────
  console.log('── R4-4: Registrar devolución ─────────────────────────────');
  const devuelto = await registrarDevolucion(prestamo.id, '2024-06-15');
  console.log(`Préstamo #${devuelto.id} devuelto el ${devuelto.fecha_devolucion_real}`);
  console.log(`Copias disponibles de "${devuelto.libro.titulo}": ${devuelto.libro.copias_disponibles}`);

  // ── 5. Préstamos activos ────────────────────────────────────────────────────
  console.log('── R4-5: Préstamos activos ────────────────────────────────');
  const activos = await consultarPrestamosActivos();
  if (activos.length === 0) {
    console.log('  No hay préstamos activos.');
  } else {
    activos.forEach(p => {
      console.log(
        `  Préstamo #${p.id} | "${p.libro.titulo}" → ${p.usuario.nombre}` +
        ` | Vence: ${p.fecha_devolucion_esp}`
      );
    });
  }

  console.log('\n✅ Demo completada correctamente.');
  await sequelize.close();
}

main().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
