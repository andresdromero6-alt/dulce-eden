# Dulce Edén · by Kyomi Dennis

Página web de venta de alfajores de **Dulce Edén** (Santa Marta, Colombia), en tonos beige, crema y chocolate.

- Instagram: [@dulce_eden7](https://www.instagram.com/dulce_eden7/)
- Pedidos: [WhatsApp](https://wa.me/message/EIVCKWWJQS27C1)

## Archivos

| Archivo | Para qué sirve |
| --- | --- |
| `index.html` | Contenido: textos, sabores, pasos para pedir y enlaces |
| `styles.css` | Colores, tipografías y animaciones |
| `script.js` | Animaciones al hacer scroll |
| `assets/` | Logo e ilustraciones de los sabores (`assets/sabores/`) |

## Cómo editar

- **Sabores:** en `index.html`, sección `<section class="sabores">`. Cada `<li class="sabor">` es un sabor.
- **Descripción de un sabor (la ficha que se abre al tocarlo):** edita el texto de `data-desc="..."` de ese sabor. El nombre está en `data-nombre`.
- **Pasar un sabor de "Coming soon" a disponible:** copia la estructura de un sabor disponible (con el enlace `<a>` y "Pedir este sabor") quita la clase `sabor-pronto`, cambia `data-disponible="no"` por `"si"` y reemplaza la etiqueta `<span class="pronto">` por `<span class="sabor-pedir">Ver sabor</span>`.
- **Enlace de WhatsApp:** busca `wa.me/message/` en `index.html` y reemplázalo en todos los sitios.
- **Colores:** variables al inicio de `styles.css` (`--beige`, `--crema`, `--chocolate`).

## Verla en tu computador

Abre `index.html` en el navegador. No necesita instalación.

## Publicarla gratis con GitHub Pages

En el repositorio: **Settings → Pages → Branch: `main` / carpeta `/ (root)` → Save**.
