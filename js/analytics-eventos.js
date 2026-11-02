
/*
 * Plantillas Master - Seguimiento de clics GA4
 */

(() => {
    "use strict";

    function enviarEvento(nombre, parametros = {}) {
        if (typeof window.gtag !== "function") {
            return;
        }

        window.gtag("event", nombre, parametros);
    }

    function obtenerPagina() {
        return window.location.pathname
            .split("/")
            .pop() || "index.html";
    }

    function obtenerNombreElemento(elemento) {
        // Evitar registrar texto ingresado por usuarios
        const etiqueta = elemento.getAttribute(
            "data-analytics-label"
        );

        if (etiqueta) return etiqueta;

        return elemento.id ||
            elemento.getAttribute("name") ||
            elemento.tagName.toLowerCase();
    }

    // Detectar clics en botones y enlaces
    document.addEventListener("click", (evento) => {
        if (!(evento.target instanceof Element)) return;

        const elemento = evento.target.closest(
            "button, a, input[type='button'], input[type='submit']"
        );

        if (!elemento) return;

        // Excluir elementos deshabilitados
        if (elemento.matches(":disabled")) return;

        // Permitir excluir elementos manualmente
        if (elemento.closest("[data-analytics-ignore]")) {
            return;
        }

        const nombre = obtenerNombreElemento(elemento);

        const parametros = {
            pagina: obtenerPagina(),
            elemento: nombre
        };

        // Identificar el destino sin registrar URLs
        // completas ni parámetros personales
        if (elemento.tagName === "A") {
            try {
                const destino = new URL(
                    elemento.href,
                    window.location.href
                );

                parametros.destino = destino.hostname;
            } catch {
                // Ignorar enlaces no válidos
            }
        }

        enviarEvento("clic_Interfaz", parametros);
    });

})();