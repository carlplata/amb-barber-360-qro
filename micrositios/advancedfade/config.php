<?php
/**
 * Acceso a Advanced Fade (ambbarberia.mx/advancedfade).
 * Un solo usuario y contraseña para todos los alumnos. Sin base de datos.
 * Para cambiar la contraseña: genera un hash con
 *   php -r 'echo password_hash("nueva-contraseña", PASSWORD_DEFAULT);'
 * pégalo en PASSWORD_HASH y cambia SESSION_SECRET (cierra la sesión de todos).
 */
if (!defined('AMB_CA')) { http_response_code(404); exit; }

const SITE_NAME      = 'Advanced Fade';
const SITE_SLUG      = 'advancedfade';
const FONTS_URL      = 'https://fonts.googleapis.com/css2?family=Mona+Sans:wdth,wght@100,400;100,500;125,300&display=swap';
const LOGIN_USER     = 'alumno master'; // en minúsculas; se compara sin importar mayúsculas ni espacios dobles
const PASSWORD_HASH  = '$2y$10$ip4oJVHUL99VQoT6xT7yp.qdEyR/teT2NZG4SYtyh7KjQ7fbzAt82';
const SESSION_SECRET = 'c598d1b80f636af2daf0e155fa34fe3072d9bd05d929aeb6ef7d0d83c65209d2';
const SESSION_DAYS   = 30;
const COOKIE_NAME    = 'amb_advancedfade';
const COOKIE_PATH    = '/advancedfade/';
