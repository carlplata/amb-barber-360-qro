// Micrositios de alumnos AMB: clases vistas (guardadas solo en este navegador) y estado del video.
(function () {
    var body = document.body;
    var mod = body.getAttribute("data-module");
    var lesson = Number(body.getAttribute("data-lesson"));
    var key = "amb-" + (body.getAttribute("data-site") || "curso") + "-vistas-" + mod;

    function read() {
        try { return JSON.parse(localStorage.getItem(key) || "[]"); } catch (e) { return []; }
    }
    function write(list) {
        try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* sin almacenamiento */ }
    }

    var links = document.querySelectorAll("[data-lesson-link]");
    var progress = document.querySelector("[data-progress]");
    var toggle = document.querySelector("[data-watch]");

    function paint() {
        var seen = read();
        links.forEach(function (a) {
            var on = seen.indexOf(Number(a.getAttribute("data-lesson-link"))) !== -1;
            a.querySelector("[data-seen]").hidden = !on;
        });
        if (progress && links.length) {
            var done = seen.filter(function (n) { return n >= 1 && n <= links.length; }).length;
            progress.textContent = done + " de " + links.length + " vistas";
            progress.hidden = false;
            var meter = document.querySelector("[data-meter]");
            if (meter) {
                meter.querySelector("span").style.transform = "scaleX(" + (done / links.length) + ")";
                meter.hidden = false;
            }
        }
        if (toggle) {
            var mine = seen.indexOf(lesson) !== -1;
            toggle.setAttribute("aria-pressed", String(mine));
            toggle.textContent = mine ? "Vista" : "Marcar como vista";
            toggle.hidden = false;
        }
    }

    if (toggle) {
        toggle.addEventListener("click", function () {
            var seen = read();
            var i = seen.indexOf(lesson);
            if (i === -1) seen.push(lesson); else seen.splice(i, 1);
            write(seen);
            paint();
        });
    }

    // Al pasar a la siguiente clase, la actual cuenta como vista.
    var next = document.querySelector("[data-next]");
    if (next) {
        next.addEventListener("click", function () {
            var seen = read();
            if (seen.indexOf(lesson) === -1) { seen.push(lesson); write(seen); }
        });
    }

    var frame = document.querySelector(".frame");
    if (frame) {
        var iframe = frame.querySelector("iframe");
        iframe.addEventListener("load", function () { frame.setAttribute("data-state", "ready"); });
    }

    var current = document.querySelector(".lesson[aria-current]");
    if (current && current.scrollIntoView && window.matchMedia("(min-width: 60rem)").matches) {
        current.scrollIntoView({ block: "nearest" });
    }

    paint();
})();
