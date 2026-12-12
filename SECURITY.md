# Política de Seguridad (Security Policy)

## Controles de Seguridad Implementados
1. **Content Security Policy (CSP) Estricta:** Bloqueo de scripts inline, `eval()`, objetos embebidos (`object-src 'none'`) y restricción explícita de marcos (`frame-src https://www.youtube-nocookie.com`).
2. **Prevención de XSS DOM-Based:** Todo el JavaScript (`assets/js/app.js`) opera bajo `'use strict'` y actualiza el DOM exclusivamente mediante `textContent` y `classList`.
3. **Cero Dependencias Externas No Auditadas:** No se cargan hojas de estilo ni scripts desde CDNs de terceros, eliminando riesgos de ataques a la cadena de suministro (Supply Chain / SRI).
4. **Despliegue Seguro en GitHub Pages:** Flujo automatizado con principio de mínimo privilegio (`GITHUB_TOKEN` con permisos acotados).

## Reporte de Vulnerabilidades
Si detectas algún problema de seguridad en este repositorio educativo, abre un reporte privado mediante la pestaña **Security Advisories** de GitHub.
