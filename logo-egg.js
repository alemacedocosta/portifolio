(function () {
    "use strict";

    var logo = document.getElementById("my-logo");
    if (!logo || logo.dataset.eggReady === "true") return;
    logo.dataset.eggReady = "true";

    var busy = false;

    logo.addEventListener("click", function () {
        if (busy) return;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

        busy = true;
        var maxWidth = Math.max(0, window.innerWidth - logo.clientWidth);
        var maxHeight = Math.max(0, window.innerHeight - logo.clientHeight);
        var steps = 10;
        var counter = 0;

        function moveLogo() {
            if (counter >= steps) {
                logo.style.transition = "transform 1s ease-out";
                logo.style.transform = "translate(0, 0) rotate(0deg)";
                window.setTimeout(function () {
                    busy = false;
                }, 1000);
                return;
            }

            var randomX = Math.floor(Math.random() * maxWidth);
            var randomY = Math.floor(Math.random() * maxHeight);
            var randomRotation = Math.floor(Math.random() * 360);

            logo.style.transition = "transform 0.5s linear";
            logo.style.transform = "translate(" + randomX + "px, " + randomY + "px) rotate(" + randomRotation + "deg)";

            counter += 1;
            window.setTimeout(moveLogo, 400);
        }

        moveLogo();
    });
})();
