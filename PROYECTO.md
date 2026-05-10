# ByteCode Insight — Estado del Proyecto

## Dominio y Hosting
- **Dominio:** bytecodeinsight.com
- **Hosting:** IONOS shared hosting (solo soporta archivos estáticos — HTML, CSS, JS)
- **FTP:** sftp://u116883859@access1010954685.webspace-data.io | usuario: u116883859
- **Estado:** WordPress eliminado, sitio estático subido y live

## Stack
- HTML estático + Tailwind CSS (CDN) + JavaScript puro
- Sin base de datos, sin backend
- Todo el procesamiento de herramientas ocurre en el navegador del usuario
- i18n bilingüe ES/EN via `/js/i18n.js?v=3`

## Estructura de archivos
```
bytecodeinsight-web/
├── index.html                          ← Home con grid de herramientas
├── sitemap.xml                         ← Enviado a Google Search Console
├── robots.txt
├── css/
│   └── tools.css                       ← Estilos base compartidos
├── js/
│   └── i18n.js                         ← Sistema de traducción ES/EN (v=3)
├── herramientas/
│   ├── index.html                      ← Catálogo con filtros por categoría
│   ├── subtitulos.html                 ← Extractor Whisper AI (llama a Railway API)
│   ├── comprimir-imagen.html
│   ├── qr.html
│   ├── generar-pdf.html
│   ├── pdf-imagen.html
│   ├── contrasena.html
│   ├── redimensionar-imagen.html       ← 6 presets redes sociales
│   ├── heic-a-jpg.html                 ← Usa heic2any@0.0.4 CDN
│   ├── srt-a-texto.html
│   └── limpiar-transcripcion.html
├── blog/
│   ├── index.html
│   ├── extraer-subtitulos-audio.html
│   ├── comprimir-imagenes-sin-perder-calidad.html
│   ├── crear-codigo-qr-personalizado.html
│   ├── generar-pdf-online-gratis.html
│   └── herramientas-gratis-productividad-2026.html
└── noticias/
    ├── index.html                      ← Listing con 49 artículos filtrable por categoría
    ├── is-xai-the-new-standard-in-neocloud-architecture.html
    ├── cerebras-ipo-how-openais-partner-is-pioneering-the-future-of-ai-chip-technology.html
    ├── ai-outperforms-human-doctors-in-emergency-room-diagnoses-a-harvard-study.html
    └── apple-faces-surprise-surge-in-ai-driven-demand-for-macs.html
```

## AdSense
- **Publisher ID:** ca-pub-7407504994880729
- Script insertado en las 23 páginas HTML
- Auto Ads activar en: AdSense → Anuncios → Por sitio → bytecodeinsight.com

## Google Search Console
- Dominio ya verificado (desde época WordPress)
- Sitemap enviado: https://bytecodeinsight.com/sitemap.xml
- 23 páginas descubiertas

## Herramienta Whisper (extractor de subtítulos)
- Requiere API Python/Flask en Railway (no en IONOS — no soporta Python)
- Durante desarrollo llama a localhost:5001
- En producción debe apuntar a URL de Railway
- Pendiente: hacer deploy de Flask a Railway y actualizar URL en subtitulos.html

## Contenido de noticias
- Source: WordPress XML export en D:\EL CODIGO DE LA DISCIPLINA\Tu mente no quiere que crezcas\bytecodeinsight.WordPress.2026-05-09.xml
- 229 artículos publicados (Jun 2024 – May 2026)
- Solo 4 tienen página individual — el resto aparece en el listing como "próximamente"
- Categorías: IA, Tendencias, Tech Empresarial, Ciberseguridad, Tec. Emergentes, Noticias, Software

## Pendientes
- [ ] Deploy Whisper API a Railway y actualizar URL en herramientas/subtitulos.html
- [ ] Activar Auto Ads en AdSense
- [ ] Crear más páginas individuales de noticias (hay 45 artículos sin página)
- [ ] Trafico: publicar en Reddit, YouTube Shorts mostrando las herramientas
