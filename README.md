# Obra Plan · Web pública

Implementación estática del diseño [Web Obra Plan en Figma](https://www.figma.com/design/UVY8ZyEXy3nXrTInbUnjl1/Obra-Plan-ERP?node-id=309-2385).

## Publicación

GitHub Pages publica `main` desde la raíz del repositorio. La web no necesita compilación, dependencias de JavaScript ni servicios externos para servir sus archivos. `.nojekyll` permite publicar directamente HTML, CSS, JavaScript, vectores y fuentes.

URL: https://abp-tech.github.io/obraplan/

Todos los recursos usan rutas relativas para funcionar también bajo `/obraplan/`. No se añade un dominio personalizado: el repositorio ya tenía retirado `CNAME`.

## Contenido y funcionamiento

- Diseño adaptable de escritorio (1440), tableta (820) y móvil (390), con comprobación adicional a 320 px.
- Navegación interna, acordeones de funciones y perfiles, preguntas frecuentes y ventanas informativas.
- Los formularios validan el correo y preparan una solicitud dirigida a **info@obraplan.es** mediante la aplicación de correo del visitante. El visitante debe confirmar el envío allí. No existe recepción automática ni almacenamiento de solicitudes en esta web estática.
- El acceso al ERP conserva https://erp.akkobuilding.com/ hasta confirmar su migración.
- Centro de ayuda abre un correo a info@obraplan.es hasta disponer de una dirección de soporte propia.
- Sin analítica, rastreadores, cookies de seguimiento ni fuentes externas en tiempo de ejecución.
- Logos e iconos originales descargados de Figma; Roboto alojada localmente, con licencia en `assets/fonts/OFL.txt`.

## Elementos que siguen pendientes en el diseño

- Teléfono comercial: no se publica un número inventado ni el texto «Teléfono [pendiente]».
- Capturas reales del producto: se conservan los espacios y textos del diseño; no se publican datos del ERP ni se inventan imágenes.
- Aviso legal y política de privacidad completos: las ventanas informativas indican que falta el contenido definitivo y ofrecen el correo de contacto. Reemplazarlas al recibir los textos aprobados.

## Desarrollo local

Desde la raíz, ejecutar `python3 -m http.server 8177` y abrir http://localhost:8177/. El contenido puede editarse directamente en `index.html`, `assets/styles.css` y `assets/app.js`.

Se mantienen los archivos históricos no relacionados que ya existían en el repositorio, incluido Marketplace. La portada nueva no enlaza esos prototipos.
