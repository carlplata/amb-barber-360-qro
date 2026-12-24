<?php
/**
 * Acceso a Avanzado Textura (ambbarberia.mx/textura).
 * Un solo usuario y contraseña para todos los alumnos. Sin base de datos.
 * Para cambiar la contraseña: genera un hash con
 *   php -r 'echo password_hash("nueva-contraseña", PASSWORD_DEFAULT);'
 * pégalo en PASSWORD_HASH y cambia SESSION_SECRET (cierra la sesión de todos).
 */
if (!defined('AMB_CA')) { http_response_code(404); exit; }

const SITE_NAME      = 'Avanzado Textura';
const SITE_SLUG      = 'textura';
const FONTS_URL      = 'https://fonts.googleapis.com/css2?family=Six+Caps&family=Bevan&family=Archivo+Narrow:wght@400;500;600&display=swap';
const LOGIN_USER     = 'alumno master'; // en minúsculas; se compara sin importar mayúsculas ni espacios dobles
const PASSWORD_HASH  = '$2y$10$ip4oJVHUL99VQoT6xT7yp.qdEyR/teT2NZG4SYtyh7KjQ7fbzAt82';
const SESSION_SECRET = '8e848bde6ac0c7b69f42c6f5a2c7734d095f56b8c9efbb7497a0f6c7ecb46c74';
const SESSION_DAYS   = 30;
const COOKIE_NAME    = 'amb_textura';
const COOKIE_PATH    = '/textura/';
