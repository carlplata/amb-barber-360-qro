# Micrositios de alumnos

Zonas privadas con videos del curso. Solo en Hostinger (necesitan PHP); `scripts/build-micrositios.sh` las copia al build.

| Carpeta | URL | Usuario | Diseño (Hallmark) |
| --- | --- | --- | --- |
| `cursoamos/` | ambbarberia.mx/cursoamos | alumno | Furrow (claro, crema y naranja) |
| `advancedfade/` | ambbarberia.mx/advancedfade | alumno master | Midnight (azul noche) |
| `textura/` | ambbarberia.mx/textura | alumno master | Broadside (cartel, crema y bermellón) |

- `_comun/`: la página (`index.php`), `app.js` y `.htaccess`, iguales para todos.
- Cada micrositio: `config.php` (nombre, usuario, hash de contraseña, secreto de sesión), `videos.php` (IDs de Drive en orden) y sus estilos.
- Sin base de datos: la sesión es una cookie firmada de 30 días; las clases vistas se guardan en el navegador del alumno.
