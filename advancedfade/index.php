<?php
declare(strict_types=1);

const AMB_CA = true;
require __DIR__ . '/config.php';
$modules = require __DIR__ . '/videos.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('Referrer-Policy: strict-origin-when-cross-origin');

function h(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }

function is_https(): bool {
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
        || (($_SERVER['SERVER_PORT'] ?? '') === '443');
}

function sign(string $exp): string { return hash_hmac('sha256', $exp, SESSION_SECRET); }

function set_session(int $exp): void {
    $value = $exp > 0 ? $exp . '.' . sign((string)$exp) : '';
    setcookie(COOKIE_NAME, $value, [
        'expires'  => $exp > 0 ? $exp : time() - 3600,
        'path'     => COOKIE_PATH,
        'secure'   => is_https(),
        'httponly' => true,
        'samesite' => 'Lax',
    ]);
}

function signed_in(): bool {
    $raw = $_COOKIE[COOKIE_NAME] ?? '';
    if (!preg_match('/^(\d+)\.([a-f0-9]{64})$/', $raw, $m)) return false;
    return (int)$m[1] > time() && hash_equals(sign($m[1]), $m[2]);
}

function back(string $query = ''): void {
    header('Location: ' . COOKIE_PATH . ($query !== '' ? '?' . $query : ''), true, 303);
    exit;
}

/* ---- Acciones ---- */
$error = '';
if (($_SERVER['REQUEST_METHOD'] ?? 'GET') === 'POST') {
    $action = $_POST['action'] ?? '';
    if ($action === 'logout') {
        set_session(0);
        back();
    }
    if ($action === 'login') {
        $user = strtolower(preg_replace('/\s+/', ' ', trim((string)($_POST['usuario'] ?? ''))));
        $pass = (string)($_POST['contrasena'] ?? '');
        if (hash_equals(LOGIN_USER, $user) && password_verify($pass, PASSWORD_HASH)) {
            set_session(time() + SESSION_DAYS * 86400);
            back();
        }
        usleep(600000); // frena intentos repetidos
        $error = 'Usuario o contraseña incorrectos. Revisa mayúsculas y vuelve a intentar.';
    }
}

$authed = signed_in();

/* ---- Clase actual (estado en la URL) ---- */
$current = $modules[0];
foreach ($modules as $mod) {
    if (($_GET['m'] ?? '') === $mod['slug']) { $current = $mod; break; }
}
$count = count($current['videos']);
$n = max(1, min($count ?: 1, (int)($_GET['v'] ?? 1)));
$fileId = $count ? $current['videos'][$n - 1] : '';
$link = static fn(array $mod, int $i): string => '?m=' . rawurlencode($mod['slug']) . '&v=' . $i;
$pad = static fn(int $i): string => str_pad((string)$i, 2, '0', STR_PAD_LEFT);
$wa = 'https://wa.me/5214423643964?text=' . rawurlencode('Hola, soy alumno de ' . SITE_NAME . ' y necesito ayuda para entrar a los videos.');

?><!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow">
<title><?= $authed ? h(($count ? 'Clase ' . $n . ', ' . $current['title'] : $current['title']) . ' | ' . SITE_NAME) : 'Entra a tus clases | ' . h(SITE_NAME) ?></title>
<meta name="description" content="Videos de <?= h(SITE_NAME) ?> para alumnos de AMB Asociación Mexicana de Barbería.">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="<?= h(FONTS_URL) ?>" rel="stylesheet">
<link rel="stylesheet" href="styles.css?v=2">
</head>
<?php if (!$authed): ?>
<body class="page-login">
<main class="login">
    <p class="wordmark wordmark--center"><span class="wordmark__amb">AMB</span> <?= h(SITE_NAME) ?></p>
    <section class="entry login__card" aria-labelledby="login-title">
        <div class="entry__head">
            <h1 id="login-title">Entra a tus clases</h1>
        </div>
        <form class="login__form" method="post" action="<?= h(COOKIE_PATH) ?>" novalidate>
            <input type="hidden" name="action" value="login">
            <p class="login__lead">Usa el usuario y la contraseña que te dio la escuela.</p>
            <div class="field">
                <label for="usuario">Usuario</label>
                <input id="usuario" name="usuario" type="text" value="<?= h((string)($_POST['usuario'] ?? '')) ?>" autocomplete="username" autocapitalize="none" spellcheck="false" required <?= $error ? 'aria-invalid="true" aria-describedby="login-error"' : 'autofocus' ?>>
            </div>
            <div class="field">
                <label for="contrasena">Contraseña</label>
                <input id="contrasena" name="contrasena" type="password" autocomplete="current-password" required <?= $error ? 'aria-invalid="true" aria-describedby="login-error" autofocus' : '' ?>>
            </div>
            <p class="login__error" id="login-error" role="alert"><?= h($error) ?></p>
            <button type="submit" class="btn btn--primary btn--block">Entrar</button>
        </form>
    </section>
    <p class="login__help">¿No los tienes? <a href="<?= h($wa) ?>" target="_blank" rel="noopener noreferrer">Escríbenos por WhatsApp</a>.</p>
</main>
</body>
<?php else: ?>
<body class="page-library" data-site="<?= h(SITE_SLUG) ?>" data-module="<?= h($current['slug']) ?>" data-lesson="<?= $n ?>">
<header class="bar">
    <div class="container bar__inner">
        <a class="wordmark" href="<?= h(COOKIE_PATH) ?>" aria-label="<?= h(SITE_NAME) ?>, inicio"><span class="wordmark__amb">AMB</span> <?= h(SITE_NAME) ?></a>
        <form method="post" action="<?= h(COOKIE_PATH) ?>">
            <input type="hidden" name="action" value="logout">
            <button type="submit" class="btn btn--quiet">Salir</button>
        </form>
    </div>
</header>

<main class="container library<?= ($count || count($modules) > 1) ? '' : ' library--solo' ?>">
    <section class="player" aria-labelledby="lesson-title">
        <?php if ($count): ?>
        <div class="player__title">
            <h1 id="lesson-title">Clase <?= $n ?></h1>
            <p class="player__meta"><?= h($current['title']) ?>, <span class="num">clase <?= $n ?> de <?= $count ?></span></p>
        </div>
        <div class="frame" data-state="loading">
            <iframe
                src="https://drive.google.com/file/d/<?= h($fileId) ?>/preview"
                title="<?= h($current['title'] . ', clase ' . $n) ?>"
                allow="autoplay; fullscreen"
                allowfullscreen
                loading="eager"></iframe>
            <p class="frame__loading" aria-hidden="true">Cargando el video</p>
        </div>
        <div class="player__keys">
            <?php if ($n > 1): ?>
            <a class="btn" href="<?= h($link($current, $n - 1)) ?>">Anterior</a>
            <?php endif; ?>
            <button type="button" class="btn btn--toggle" data-watch aria-pressed="false" hidden>Marcar como vista</button>
            <?php if ($n < $count): ?>
            <a class="btn btn--primary" href="<?= h($link($current, $n + 1)) ?>" data-next>Siguiente clase</a>
            <?php endif; ?>
        </div>
        <p class="player__help">¿No carga? Espera unos segundos o <a href="https://drive.google.com/file/d/<?= h($fileId) ?>/view" target="_blank" rel="noopener noreferrer">ábrelo en Drive</a>.</p>
        <?php else: ?>
        <div class="player__title">
            <h1 id="lesson-title"><?= h($current['title']) ?></h1>
        </div>
        <div class="empty">
            <p class="empty__head">Los videos de este módulo vienen en camino.</p>
            <?php if ($current['slug'] !== $modules[0]['slug']): ?>
            <p>Mientras, sigue con <a href="<?= h($link($modules[0], 1)) ?>"><?= h($modules[0]['title']) ?></a>.</p>
            <?php else: ?>
            <p>En cuanto estén listos aparecen aquí; usa el mismo usuario y contraseña.</p>
            <?php endif; ?>
        </div>
        <?php endif; ?>
    </section>

    <?php if ($count || count($modules) > 1): ?>
    <aside class="index" aria-label="Clases del curso">
        <?php if (count($modules) > 1): ?>
        <nav class="tabs" aria-label="Módulos">
            <?php foreach ($modules as $mod): ?>
            <a class="tab" href="<?= h($link($mod, 1)) ?>"<?= $mod['slug'] === $current['slug'] ? ' aria-current="page"' : '' ?>><?= h($mod['title']) ?></a>
            <?php endforeach; ?>
        </nav>
        <?php endif; ?>
        <?php if ($count): ?>
        <div class="sheet">
            <div class="sheet__head">
                <h2><?= h($current['title']) ?></h2>
                <p class="sheet__progress num" data-progress hidden></p>
            </div>
            <div class="meter" data-meter hidden><span></span></div>
            <ol class="lessons">
                <?php for ($i = 1; $i <= $count; $i++): ?>
                <li>
                    <a class="lesson" href="<?= h($link($current, $i)) ?>" data-lesson-link="<?= $i ?>"<?= $i === $n ? ' aria-current="page"' : '' ?>>
                        <span class="lesson__n num"><?= $pad($i) ?></span>
                        <span class="lesson__name">Clase <?= $i ?></span>
                        <span class="chip" data-seen hidden>Vista</span>
                    </a>
                </li>
                <?php endfor; ?>
            </ol>
        </div>
        <?php endif; ?>
    </aside>
    <?php endif; ?>
</main>
<script src="app.js?v=2" defer></script>
</body>
<?php endif; ?>
</html>
