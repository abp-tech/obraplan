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
- Formspree activo con endpoint `https://formspree.io/f/xyejlbkj`, bajo la cuenta verificada jtraveset@akkobuilding.com. Las notificaciones se envían temporalmente a ese mismo correo, por indicación del propietario. No se ha contratado un plan de pago.
- info@obraplan.es continúa como contacto público y correo vinculado pendiente de verificar. Cuando se verifique, seleccionar ese destinatario en Workflow → Email del mismo formulario: no hay que modificar el endpoint de la web. Actualizar también el aviso de privacidad para reflejar el cambio.
- Envío mediante `fetch` con FormData y comprobación de aceptación del servidor. Se mantienen los datos ante errores y se evitan envíos simultáneos. La página de confirmación solo se muestra después de que Formspree acepte la solicitud.
- Centro de ayuda publicado en `/ayuda/`: portada, nueve categorías, 14 guías con contenido de Figma y 47 temas buscables. Los temas sin artículo se identifican y permiten consultar con soporte por correo.
- La búsqueda funciona sin servicios externos y con navegación móvil plegable. Las valoraciones de artículos siguen preparando un correo; no se simula su envío ni su almacenamiento.
- Sin analítica de visitantes, publicidad ni fuentes externas. El formulario carga reCAPTCHA de Google al empezar a interactuar; utiliza recaptcha.net para reducir la exposición a otras cookies de Google. Al enviar se transmiten los datos y el token a Formspree. Privacidad informa de ambos proveedores.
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
- El botón de envío está activo con el endpoint configurado; los errores conservan los datos para reintentar.

## SEO y protección del navegador

- Sitemap con las 26 URL canónicas de contenido y contacto; robots.txt enlaza el mapa. Agradecimiento, 404 y Marketplace quedan fuera del mapa. Marketplace conserva su contenido y lleva noindex,follow.
- Canonical, Open Graph, tarjetas sociales y JSON-LD WebSite/WebPage/BreadcrumbList. Imagen social local PNG de 1200×630 basada en la marca existente; no altera las pantallas.
- CSP mediante meta, con recursos propios y conexiones al endpoint concreto de Formspree; JSON-LD autorizado con hash. Política de referencias strict-origin-when-cross-origin compatible con el filtro de dominio de Formspree.
- La política se aplica a la web actual y 404; el Marketplace histórico conserva su implementación y solo recibe noindex. No se simulan cabeceras HSTS, X-Content-Type-Options, Permissions-Policy o frame-ancestors mediante etiquetas meta.
- Formspree: filtro antispam activo, correo/nombre/motivo obligatorios en servidor y proyecto restringido a obraplan.es. La restricción usa Referer; no equivale a autenticar al visitante.
- CAPTCHA v2 checkbox pendiente de claves propias: añadir site key pública en la web y secret key solo en Formspree, nunca en el repositorio. Antes de activarlo, adaptar CSP a los recursos necesarios, informar de su uso y probarlo; no activar el CAPTCHA intermedio incompatible con AJAX.
- Tras regenerar ayuda, ejecutar `python3 reference/harden_public.py` desde este directorio. Mantener el generador y las evidencias fuera de la publicación.
- Search Console requiere verificación de propiedad; no se ha inventado un token ni añadido analítica. Los datos legales y la política completa siguen pendientes del titular.

## reCAPTCHA v2 de casilla

- Clave pública de producción en `acceso/index.html`, registrada para obraplan.es. No se guarda ninguna clave secreta en la web ni en el repositorio.
- API de Google desde recaptcha.net, solo en contacto y al empezar a interactuar. CSP permite únicamente las rutas de reCAPTCHA necesarias y gstatic; las demás páginas mantienen su política local.
- La casilla es obligatoria antes del POST. El token g-recaptcha-response se envía en FormData; caducidad, carga fallida y errores de envío permiten repetir la comprobación conservando los datos. El widget usa formato compacto si el espacio disponible es inferior a 304px.
- Activación del servidor pendiente de que el titular pegue la clave secreta en Formspree → Settings → CAPTCHA → Custom reCAPTCHA y guarde. Hasta confirmar ese paso no se considera cerrada la protección.
- Prueba final pendiente: completar personalmente la casilla de producción, enviar una solicitud y verificar FORM-OBRA PLAN. No se ha simulado una validación de Google o del servidor.
