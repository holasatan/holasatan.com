// HOLA SATÁN · landing
// Calcula la próxima fecha de drop. Si falla, la página sigue igual.
(function () {
  "use strict";

  // mes empieza en 0 (3 = abril)
  var FIJAS = [
    { name: "walpurgis", m: 3, d: 30 },
    { name: "6/6/6", m: 5, d: 6 },
    { name: "samhain", m: 9, d: 31 }
  ];

  var t = new Date();
  var hoy = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  var lista = [];

  FIJAS.forEach(function (f) {
    var d = new Date(hoy.getFullYear(), f.m, f.d);
    if (d < hoy) d = new Date(hoy.getFullYear() + 1, f.m, f.d);
    lista.push({ name: f.name, date: d });
  });

  // próximo viernes 13
  for (var i = 0; i < 24; i++) {
    var v = new Date(hoy.getFullYear(), hoy.getMonth() + i, 13);
    if (v.getDay() === 5 && v >= hoy) { lista.push({ name: "viernes 13", date: v }); break; }
  }

  lista.sort(function (a, b) { return a.date - b.date; });
  var r = lista[0];
  var dias = Math.round((r.date - hoy) / 86400000);
  var pad = function (n) { return (n < 10 ? "0" : "") + n; };

  var txt = "próximo drop · " + r.name + " · " + pad(r.date.getDate()) + "." + pad(r.date.getMonth() + 1) + "." + r.date.getFullYear() +
    (dias === 0 ? " · hoy" : dias === 1 ? " · mañana" : " · faltan " + dias + " días");
  var tiras = document.querySelectorAll(".strip__t");
  for (var k = 0; k < tiras.length; k++) tiras[k].textContent = txt;

})();

// Spotify: el iframe solo se crea cuando alguien pulsa (RGPD: nada de terceros sin permiso)
(function () {
  var marco = document.getElementById("marco");
  var box = document.getElementById("spotify");
  if (!marco || !box) return;

  // marco: "hola satán" repetido; dos copias iguales para que el bucle no salte
  var t = new Array(25).join("hola satán · ");
  var bs = marco.querySelectorAll(".marco__b");
  for (var i = 0; i < bs.length; i++) bs[i].innerHTML = "<i>" + t + t + "</i>";

  box.querySelector(".musica__play").addEventListener("click", function () {
    var f = document.createElement("iframe");
    f.src = box.getAttribute("data-src");
    f.title = "Lista de hola satán en Spotify";
    f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    box.innerHTML = "";
    box.appendChild(f);
    marco.classList.add("on");
  });
})();
