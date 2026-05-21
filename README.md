# Biblioteca Digital - Backend con Sequelize

Backend de datos para una biblioteca digital implementado con **Node.js**, **Sequelize** y **SQLite**.

## Estructura del proyecto

- `src/config/database.js` - Configuración de conexión de Sequelize.
- `src/config/sequelize.js` - Instancia de Sequelize.
- `src/models/` - Modelos y asociaciones.
- `src/migrations/` - Migraciones para crear el esquema.
- `src/seeders/` - Datos iniciales.
- `src/services/BibliotecaService.js` - Lógica de negocio y CRUD.
- `src/index.js` - Demo de uso.

## Requisitos

- Node.js >= 18
- npm

## Instalación

```bash
npm install
```

## Uso

```bash
npm run migrate
npm run seed
npm start
```

## Comandos adicionales

```bash
npm run migrate:undo
npm run seed:undo
npm run reset
```

## Funcionalidades implementadas

- Modelos: `Autor`, `Libro`, `Usuario`, `Prestamo`
- Relaciones: `Libro` ⇄ `Autor` (N:M), `Prestamo` → `Libro` (N:1), `Prestamo` → `Usuario` (N:1)
- Validaciones: `isbn` único, `copias_disponibles >= 0`, no se permite préstamo sin stock.
- Operaciones: crear libro con autores, listar libros activos con autores, registrar préstamo, registrar devolución, consultar préstamos activos.
- Transacciones: préstamo y devolución son atómicos.
