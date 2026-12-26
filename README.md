# Obra Plan · Web pública

Implementación estática del diseño [Web Obra Plan en Figma](https://www.figma.com/design/UVY8ZyEXy3nXrTInbUnjl1/Obra-Plan-ERP?node-id=309-2385).

## Publicación

GitHub Pages publica `main` desde la raíz del repositorio. La web no necesita compilación, dependencias de JavaScript ni servicios externos para servir sus archivos. `.nojekyll` permite publicar directamente HTML, CSS, JavaScript, vectores y fuentes.

URL de GitHub Pages: https://abp-tech.github.io/obraplan/

Todos los recursos locales usan rutas relativas para funcionar tanto bajo `/obraplan/` como en el dominio personalizado. Se conserva el `CNAME` configurado en el repositorio para `obraplan.es`.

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
- El formulario público de `/acceso/` distingue información, acceso de prueba y colaboración. Las preguntas sobre participantes, empresa en pruebas, perfiles y administración solo se habilitan para pruebas; la cantidad de usuarios aparece para equipos. Los campos ocultos se excluyen del envío.
- Se han retirado los enlaces de inicio de sesión y los enlaces directos al ERP de la portada, centro de ayuda y formulario público. El ERP y su autenticación no se modifican.
- Todos los botones de captación de la portada llevan al mismo formulario. Se han retirado los formularios de demo que abrían el correo del visitante.
- El receptor FormSubmit se retiró al devolver un error 522 durante la prueba real en el navegador. No se considera operativo ni se afirma haber entregado correos.
- Integración de Formspree preparada en `assets/access.js`. Falta crear/reclamar el formulario bajo una cuenta verificada, configurar info@obraplan.es y copiar el endpoint público al `action` del formulario. No se ha contratado ningún servicio de pago.
- El botón de envío permanece deshabilitado mientras no haya un endpoint válido. El formulario no transmite datos a un receptor inexistente ni a la propia web estática. Se ofrece el correo de contacto durante la activación.
- Tras configurar el endpoint, el envío usa `fetch` con FormData y comprobación de aceptación del servidor, mantiene los datos ante errores y evita envíos simultáneos. Antes de habilitarlo hay que actualizar el aviso de disponibilidad y Privacidad con los datos del proveedor y comprobar una entrega real.
- La página de confirmación es el destino de vuelta del servicio. No se muestra una confirmación simulada desde JavaScript antes de procesar el formulario.
- Centro de ayuda publicado en `/ayuda/`: portada, nueve categorías, 14 guías con contenido de Figma y 47 temas buscables. Los temas sin artículo se identifican y permiten consultar con soporte por correo.
- La búsqueda funciona sin servicios externos y con navegación móvil plegable. Las valoraciones de artículos siguen preparando un correo; no se simula su envío ni su almacenamiento.
- Sin analítica, rastreadores ni fuentes externas en la web. El envío del formulario está pendiente de activación y no carga proveedores externos mientras está deshabilitado.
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

## Revisión UX del formulario

- Cabecera compacta con marca, vuelta a la web y ayuda. Página clara con introducción breve y formulario prioritario; sin ilustración del plano.
- Motivo visible mediante tres opciones de radio, accesibles con teclado.
- Obligatorios: motivo, nombre y correo. Para acceso de prueba, también empresa. Todos los demás datos son opcionales.
- Los perfiles y detalles del equipo aparecen en «Personalizar la prueba (opcional)». Teléfono y cargo están en un desplegable independiente.
- Asteriscos coherentes con `required`, instrucciones previas, errores junto al campo y resumen con enlaces y foco. No se piden datos para suscribir a publicidad ni se asignan permisos desde el formulario.
- El aviso de envío no disponible aparece antes de pedir datos. El envío continúa pendiente de activar la cuenta receptora; el rediseño no lo habilita.
