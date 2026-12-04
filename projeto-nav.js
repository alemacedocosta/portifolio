// Navegação entre projetos — componente único.
// A lista vem dos cards com link no index.html, na ordem em que aparecem.
// Assim, ao publicar um projeto no index, ele entra automaticamente nesta navegação.
(function () {
    var FALLBACK = [
        { arquivo: "projeto_select.html", titulo: "Select magazine" },
        { arquivo: "projeto_cia.html", titulo: "Site Cia. da Consulta" },
        { arquivo: "projeto_super.html", titulo: "Tablet Super Interessante" },
        { arquivo: "projeto_plataforma.html", titulo: "Tablet Plataforma" },
        { arquivo: "projeto_escolaaqui.html", titulo: "App Escola aqui" },
        { arquivo: "projeto_ecossistemabv.html", titulo: "Ecossistema Solar BV" }
    ];

    var main = document.querySelector("main");
    if (!main) return;

    var atual = (location.pathname.split("/").pop() || "").split("?")[0];

    function init(projetos) {
        if (!projetos || projetos.length < 2) return;

        var indice = -1;
        for (var i = 0; i < projetos.length; i++) {
            if (projetos[i].arquivo === atual) { indice = i; break; }
        }

        // Projeto fora do index: entra na navegação mesmo assim.
        if (indice === -1) {
            projetos.push({
                arquivo: atual,
                titulo: (document.title || atual).replace(/\s*[—|-].*$/, "").trim()
            });
            indice = projetos.length - 1;
        }

        var anterior = projetos[(indice - 1 + projetos.length) % projetos.length];
        var proximo = projetos[(indice + 1) % projetos.length];

        var nav = document.createElement("section");
        nav.className = "proj-next";
        nav.setAttribute("aria-label", "Navegação entre projetos");
        nav.innerHTML =
            '<div class="proj-next__inner">' +
                '<a class="proj-nav proj-nav--prev" href="' + anterior.arquivo + '">' +
                    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5M11 6l-6 6 6 6" /></svg>' +
                    '<span class="proj-nav__title">' + anterior.titulo + '</span>' +
                '</a>' +
                '<a class="proj-nav proj-nav--next" href="' + proximo.arquivo + '">' +
                    '<span class="proj-nav__title">' + proximo.titulo + '</span>' +
                    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>' +
                '</a>' +
            '</div>';
        main.appendChild(nav);

        // cursor "Ver" nos links, igual ao hover dos cards do index
        if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
        var cur = document.createElement("div");
        cur.className = "proj-cursor";
        cur.setAttribute("aria-hidden", "true");
        cur.innerHTML = "<span>Ver</span>";
        document.body.appendChild(cur);

        var tx = 0, ty = 0, x = 0, y = 0, on = false, running = false;
        function frame() {
            x += (tx - x) * 0.25;
            y += (ty - y) * 0.25;
            cur.style.transform = "translate3d(" + x.toFixed(1) + "px," + y.toFixed(1) + "px,0)";
            if (on || Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) requestAnimationFrame(frame);
            else running = false;
        }
        function kick() {
            if (!running) {
                running = true;
                requestAnimationFrame(frame);
            }
        }
        Array.prototype.forEach.call(nav.querySelectorAll("a.proj-nav"), function (link) {
            link.addEventListener("pointerenter", function (e) {
                on = true;
                tx = e.clientX;
                ty = e.clientY;
                x = tx;
                y = ty;
                cur.classList.add("is-on");
                kick();
            });
            link.addEventListener("pointermove", function (e) {
                tx = e.clientX;
                ty = e.clientY;
                kick();
            });
            link.addEventListener("pointerleave", function () {
                on = false;
                cur.classList.remove("is-on");
            });
        });
    }

    // Lê a ordem real dos projetos publicados no index.
    if (typeof fetch !== "function" || typeof DOMParser === "undefined") {
        init(FALLBACK);
        return;
    }

    fetch("index.html", { cache: "no-store" })
        .then(function (response) {
            if (!response.ok) throw new Error("index indisponível");
            return response.text();
        })
        .then(function (html) {
            var doc = new DOMParser().parseFromString(html, "text/html");
            var links = doc.querySelectorAll(".portfolio-item a[href^='projeto_']");
            var projetos = [];

            Array.prototype.forEach.call(links, function (link) {
                var arquivo = (link.getAttribute("href") || "").split("/").pop().split("?")[0];
                if (!/^projeto_[^/]+\.html$/.test(arquivo)) return;

                var card = link.closest(".portfolio-item") || link;
                var tituloEl = link.querySelector("h3") || card.querySelector("h3");
                var titulo = (tituloEl ? tituloEl.textContent : arquivo).replace(/\s+/g, " ").trim();

                if (!projetos.some(function (p) { return p.arquivo === arquivo; })) {
                    projetos.push({ arquivo: arquivo, titulo: titulo });
                }
            });

            init(projetos.length ? projetos : FALLBACK);
        })
        .catch(function () {
            init(FALLBACK);
        });
})();
