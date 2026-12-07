# holasatan.com

Web estática (HTML + CSS + JS, sin frameworks) servida con GitHub Pages. Cada cambio en `main` se publica solo en un par de minutos.

## Cuando toques algo en LaTostadora

Los precios y enlaces de la carta están escritos a mano en `index.html`. Si cambias algo en la tienda, cámbialo aquí también:

- [ ] **Precio cambiado** → busca el enlace del producto en `index.html` y cambia el número del `<span>` que va detrás (formato `22,90`).
- [ ] **Producto nuevo** → copia una línea `<li>` del mismo diseño, pega la URL de la ficha (`https://www.latostadora.com/web/...`) y pon nombre y precio.
- [ ] **Producto dado de baja** → borra su `<li>`. Si era el último de un diseño, borra el bloque `<div class="d">` entero.
- [ ] **Diseño nuevo** → bloque `<div class="d" id="d-nombre">` nuevo y, si hay foto, añádela a la tira (`media/`, 4:5, ~800×1000, JPG).
- [ ] Abre holasatan.com en el móvil y pincha un enlace para comprobar que lleva a la ficha correcta.

## Estructura

- `index.html` · página única
- `styles.css` · estilos
- `main.js` · calcula la próxima fecha de drop (walpurgis, 6/6, samhain, viernes 13)
- `img/` · logo en SVG (vector del original)
- `fonts/` · Germania One (licencia OFL incluida)
- `media/` · vídeos y fotos
- `404.html` · cualquier URL rota vuelve a la portada
- `CNAME` · dominio holasatan.com (no tocar)
