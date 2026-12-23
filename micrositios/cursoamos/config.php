<?php
/**
 * Acceso al Curso Amos (ambbarberia.mx/cursoamos).
 * Un solo usuario y contraseña para todos los alumnos. Sin base de datos.
 *
 * Para cambiar la contraseña: genera un hash nuevo con
 *   php -r 'echo password_hash("nueva-contraseña", PASSWORD_DEFAULT);'
 * pégalo en PASSWORD_HASH y cambia SESSION_SECRET (eso cierra la sesión de todos).
 */
if (!defined('AMB_CA')) { http_response_code(404); exit; }

const SITE_NAME     = 'Curso Amos';
const SITE_SLUG     = 'cursoamos';
const FONTS_URL     = 'https://fonts.googleapis.com/css2?family=Red+Hat+Display:wght@600&family=Red+Hat+Text:wght@400;500&family=Red+Hat+Mono:wght@400;500&display=swap';
const LOGIN_USER    = 'alumno'; // en minúsculas; se compara sin importar mayúsculas
const PASSWORD_HASH = '$2y$10$ip4oJVHUL99VQoT6xT7yp.qdEyR/teT2NZG4SYtyh7KjQ7fbzAt82';
const SESSION_SECRET = '4d936bd377e47affb8fcf06a22a4c31c6cd98ae231efe4fde08a3b9b13d944d9';
const SESSION_DAYS  = 30;
const COOKIE_NAME   = 'amb_cursoamos';
const COOKIE_PATH   = '/cursoamos/';
