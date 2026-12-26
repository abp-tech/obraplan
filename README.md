# Obra Plan · Web pública

Implementación estática del diseño [Web Obra Plan en Figma](https://www.figma.com/design/UVY8ZyEXy3nXrTInbUnjl1/Obra-Plan-ERP?node-id=309-2385).

## Publicación

GitHub Pages publica `main` desde la raíz del repositorio. La web no necesita compilación, dependencias de JavaScript ni servicios externos para servir sus archivos. `.nojekyll` permite publicar directamente HTML, CSS, JavaScript, vectores y fuentes.

URL de GitHub Pages: https://abp-tech.github.io/obraplan/

Todos los recursos usan rutas relativas para funcionar tanto bajo `/obraplan/` como en el dominio personalizado. Se conserva el `CNAME` configurado en el repositorio para `obraplan.es`.

## Cabecera durante el scroll

- Las barras de utilidades y navegación permanecen juntas en la parte superior, con fondo opaco y sin saltos del contenido.
- Escritorio: navegación completa; altura conjunta aproximada de 134 px.
- Tableta (desde 768 px): navegación completa más compacta; altura aproximada de 106 px.
- Móvil (hasta 767 px): utilidades visibles y una fila con logo, botón «Demo» y botón «Menú»; altura conjunta de 101 px. El menú se despliega sobre el contenido sin aumentar la altura fija y puede desplazarse en pantallas bajas.
- El menú se cierra al elegir sección, pulsar Escape, salir del área de navegación o cambiar a tableta/escritorio. Escape devuelve el foco al botón de menú. Sin JavaScript se mantienen los enlaces visibles.
- El espacio de scroll se ajusta a la altura real de la cabecera para que los destinos de los enlaces queden visibles.

## Contenido y funcionamiento

- Diseño adaptable de escritorio (1440), tableta (820) y móvil (390), con comprobación adicional a 320 px.
- Navegación interna, acordeones de funciones y perfiles, preguntas frecuentes y ventanas informativas.
- Los formularios validan el correo y preparan una solicitud dirigida a **info@obraplan.es** mediante la aplicación de correo del visitante. El visitante debe confirmar el envío allí. No existe recepción automática ni almacenamiento de solicitudes en esta web estática.
- «Iniciar sesión» abre `/acceso/`: permite continuar al ERP real https://erp.akkobuilding.com/ o preparar una solicitud de invitación a info@obraplan.es. Esta página no recoge contraseñas ni autentica usuarios. El código y el servicio de correo del ERP son necesarios para añadir la opción dentro de su login y automatizar los envíos.
- Centro de ayuda publicado en `/ayuda/`: portada, nueve categorías, 14 guías con contenido de Figma y 47 temas buscables. Los temas que aún no tienen artículo se identifican y permiten consultar con soporte por correo. Las notas editoriales de Figma no se publican.
- Búsqueda sin servicios externos, con enlaces directos a artículos, coincidencias sin distinguir tildes, estado sin resultados y recuperación al borrar. Navegación móvil de categorías plegable.
- Las valoraciones de artículos preparan un correo; no se simula su envío ni su almacenamiento. Las consultas y las invitaciones usan el mismo destino info@obraplan.es.
- Sin analítica, rastreadores, cookies de seguimiento ni fuentes externas en tiempo de ejecución.
- Logos e ilustración originales descargados de Figma; Roboto alojada localmente, con licencia en `assets/fonts/OFL.txt`. Los iconos Material Symbols Rounded del diseño se sirven desde una fuente local de 7 KB con su licencia Apache 2.0.
- Favicon SVG original del componente `ERP / Brand logo · Format=Symbol` (Figma `282:49`), servido desde `assets/favicon.svg`.

## Elementos que siguen pendientes en el diseño

- Teléfono comercial: no se publica un número inventado ni el texto «Teléfono [pendiente]».
- Capturas reales del producto: se conservan los espacios y textos del diseño; no se publican datos del ERP ni se inventan imágenes.
- Aviso legal y política de privacidad completos: las ventanas informativas indican que falta el contenido definitivo y ofrecen el correo de contacto. Reemplazarlas al recibir los textos aprobados.

## Desarrollo local

Desde la raíz, ejecutar `python3 -m http.server 8177` y abrir http://localhost:8177/. El contenido puede editarse directamente en `index.html`, `assets/styles.css` y `assets/app.js`.

Se mantienen los archivos históricos no relacionados que ya existían en el repositorio, incluido Marketplace. La portada nueva no enlaza esos prototipos.

## Centro de ayuda y acceso

Fuentes de diseño: Centro de ayuda `309:2384`, portada `172:24`, plantilla de categoría `173:73`, 14 detalles de artículo y referencia visual de acceso `13:13`.

Se editan los documentos estáticos bajo `ayuda/` y `acceso/`, los estilos `assets/help.css` y `assets/access.css`, y las interacciones `assets/help.js` y `assets/access.js`. El índice buscable es `assets/help-index.json`.

Los directorios locales `reference/` y `evidence/` contienen material de trabajo y no deben publicarse. El generador local `reference/build_help.py` permite regenerar las páginas de ayuda a partir de los contextos inspeccionados; no forma parte del sitio publicado.
