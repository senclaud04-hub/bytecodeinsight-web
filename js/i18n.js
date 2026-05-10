const TRANSLATIONS = {
  es: {
    // Nav
    'nav.tools':      'Herramientas',
    'nav.blog':       'Blog',
    'nav.cta':        'Ver herramientas',
    // Home hero
    'hero.badge':     'Herramientas gratuitas, sin registro',
    'hero.h1a':       'Herramientas web',
    'hero.h1b':       'que realmente usas',
    'hero.sub':       'PDF, imágenes, códigos QR, subtítulos automáticos y más. Rápido, gratis y sin complicaciones.',
    'hero.cta1':      'Explorar herramientas',
    'hero.cta2':      'Leer el blog',
    'hero.stat1':     'Herramientas',
    'hero.stat2':     'Gratuito',
    'hero.stat3':     'Registros',
    // Tools section
    'tools.h2':       'Todas las herramientas',
    'tools.sub':      'Sin instalaciones. Sin cuentas. Funciona directo en tu navegador.',
    'tools.available':'Disponible',
    'tools.soon':     'Próximamente',
    // Tool cards
    'tool.subtitles.name': 'Extractor de Subtítulos',
    'tool.subtitles.desc': 'Transcribe audio o video a subtítulos .SRT con IA. Soporta múltiples idiomas.',
    'tool.qr.name':        'Generador de QR',
    'tool.qr.desc':        'Crea códigos QR personalizados para URLs, WiFi o contactos. Descarga en PNG.',
    'tool.compress.name':  'Compresor de Imágenes',
    'tool.compress.desc':  'Reduce el peso de tus imágenes hasta 90% sin perder calidad visible. JPG, PNG, WebP.',
    'tool.pdf.name':       'Generador de PDF',
    'tool.pdf.desc':       'Convierte texto o HTML a PDF con un clic. Ideal para reportes, facturas y documentos.',
    'tool.pdfimg.name':    'PDF a Imagen',
    'tool.pdfimg.desc':    'Convierte páginas de PDF a imágenes PNG o JPG de alta resolución directamente en el navegador.',
    'tool.pass.name':      'Generador de Contraseñas',
    'tool.pass.desc':      'Genera contraseñas seguras y únicas con longitud y caracteres personalizables.',
    'tool.resize.name':    'Redimensionar Imagen',
    'tool.resize.desc':    'Cambia el tamaño de tus imágenes a dimensiones exactas manteniendo la proporción original.',
    'tool.heic.name':      'HEIC a JPG',
    'tool.heic.desc':      'Convierte fotos de iPhone en formato HEIC a JPG o PNG. Sin subir nada a ningún servidor.',
    'tool.srt.name':       'SRT a Texto',
    'tool.srt.desc':       'Extrae el texto de archivos de subtítulos SRT. Elimina timestamps y numeración.',
    'tool.clean.name':     'Limpiar Transcripción',
    'tool.clean.desc':     'Elimina timestamps de transcripciones de YouTube, Whisper y otras herramientas.',
    'tool.tts.name':       'Texto a Voz',
    'tool.tts.desc':       'Convierte texto escrito a audio MP3. Ideal para crear narración de videos o podcasts.',
    // How it works
    'how.h2':   '¿Cómo funciona?',
    'how.sub':  'Tres pasos y listo. Sin complicaciones.',
    'how.1.h':  'Elige tu herramienta',
    'how.1.p':  'Selecciona la herramienta que necesitas del catálogo. No hace falta crear cuenta.',
    'how.2.h':  'Sube o escribe',
    'how.2.p':  'Arrastra tu archivo o escribe el contenido. El procesamiento ocurre en tu navegador.',
    'how.3.h':  'Descarga el resultado',
    'how.3.p':  'Obtén tu archivo procesado al instante. Tus datos no se almacenan en ningún servidor.',
    // Blog
    'blog.h2':          'Del blog',
    'blog.sub':         'Guías y tutoriales para aprovechar cada herramienta.',
    'blog.viewall':     'Ver todos los artículos',
    'blog.1.cat':       'Tutoriales',
    'blog.1.h':         'Cómo extraer subtítulos de un audio automáticamente',
    'blog.1.p':         'Aprende a transcribir audio a texto y generar archivos .SRT listos para importar en tu editor de video.',
    'blog.1.time':      '5 min de lectura',
    'blog.2.cat':       'Productividad',
    'blog.2.h':         'Cómo comprimir imágenes sin perder calidad visible',
    'blog.2.p':         'Guía práctica para reducir el peso de tus fotos manteniendo la nitidez que necesitas.',
    'blog.2.time':      '4 min de lectura',
    'blog.3.cat':       'Tutoriales',
    'blog.3.h':         'Crea tu código QR personalizado gratis en 30 segundos',
    'blog.3.p':         'Genera QR para links, WiFi, contactos o cualquier texto. Sin apps, sin registro.',
    'blog.3.time':      '3 min de lectura',
    // CTA
    'cta.h2':  '¿Listo para empezar?',
    'cta.p':   'Explora todas las herramientas gratuitas. Sin cuenta, sin límites.',
    'cta.btn': 'Ver herramientas →',
    // Footer
    'footer.privacy': 'Privacidad',
    // Tool pages common
    'tool.badge':     'Herramienta gratuita',
    'tool.back':      '← Inicio',
    // QR page
    'qr.sub':           'Crea códigos QR para URLs, textos o lo que necesites. Descarga en PNG de alta calidad.',
    'qr.type.label':    'Tipo de contenido',
    'qr.url.label':     'URL',
    'qr.text.label':    'Texto',
    'qr.email.label':   'Email',
    'qr.ssid.label':    'Nombre de red (SSID)',
    'qr.pass.label':    'Contraseña',
    'qr.security.label':'Seguridad',
    'qr.size.label':    'Tamaño (px)',
    'qr.color.label':   'Color',
    'qr.btn.generate':  'Generar QR',
    'qr.preview':       'Tu código QR aparecerá aquí',
    'qr.btn.download':  'Descargar PNG',
    // Compressor page
    'compress.sub':          'Reduce el peso de tus fotos hasta 90% sin perder calidad visible. JPG, PNG, WebP.',
    'compress.drop.h':       'Arrastra tus imágenes aquí',
    'compress.drop.p':       'o haz clic para seleccionar',
    'compress.drop.btn':     'Seleccionar imágenes',
    'compress.quality.label':'Calidad (1-100)',
    'compress.maxsize.label':'Tamaño máx (MB)',
    'compress.btn':          'Comprimir imágenes',
    'compress.results':      'Resultados',
    // PDF Generator page
    'genpdf.sub':           'Escribe o pega tu contenido y descárgalo como PDF profesional en segundos.',
    'genpdf.config':        'Configuración',
    'genpdf.title.label':   'Título del documento',
    'genpdf.pagesize.label':'Tamaño de página',
    'genpdf.orient.label':  'Orientación',
    'genpdf.portrait':      'Vertical',
    'genpdf.landscape':     'Horizontal',
    'genpdf.fontsize.label':'Tamaño de fuente',
    'genpdf.margin.label':  'Márgenes (mm)',
    'genpdf.btn':           'Generar PDF',
    'genpdf.content.label': 'Contenido del documento',
    'genpdf.chars':         'caracteres',
    'genpdf.content.note':  'El texto se procesa completamente en tu navegador. Nada se envía a servidores.',
    // Password Generator page
    'pass.sub':      'Contraseñas seguras y únicas al instante. Nada sale de tu dispositivo.',
    'pass.copy.btn': 'Copiar',
    'pass.strength': 'Fortaleza',
    'pass.length':   'Longitud',
    'pass.upper':    'Mayúsculas (A-Z)',
    'pass.lower':    'Minúsculas (a-z)',
    'pass.numbers':  'Números (0-9)',
    'pass.symbols':  'Símbolos (!@#$)',
    'pass.noambig':  'Excluir ambiguos (0,O,l,1)',
    'pass.btn':      'Generar contraseña',
    'pass.btn.bulk': 'Generar 5 contraseñas a la vez',
    'pass.toast':    '✓ Copiada al portapapeles',
    // PDF to Image page
    'pdfimg.sub':          'Convierte páginas de PDF a PNG o JPG de alta resolución. Todo en tu navegador, sin subir archivos a ningún servidor.',
    'pdfimg.drop.h':       'Arrastra tu PDF aquí',
    'pdfimg.drop.p':       'o haz clic para seleccionar',
    'pdfimg.drop.btn':     'Seleccionar PDF',
    'pdfimg.format.label': 'Formato',
    'pdfimg.scale.label':  'Escala (DPI)',
    'pdfimg.pages.label':  'Páginas',
    'pdfimg.btn':          'Convertir a imágenes',
    'pdfimg.results':      'Páginas convertidas',
    'pdfimg.dlall':        'Descargar todas',
    // Subtitles page
    'sub.api':         '⚠️ El servidor de IA no está disponible en este momento. Asegúrate de que el servicio está corriendo.',
    'sub.drop.h':      'Arrastra tu audio aquí',
    'sub.drop.p':      'o haz clic para seleccionar · M4A, MP3, WAV, MP4…',
    'sub.words.label': 'Palabras por subtítulo',
    'sub.model.label': 'Modelo Whisper',
    'sub.lang.label':  'Idioma (opcional)',
    'sub.btn':         'Transcribir audio',
    'sub.result.title':'Transcripción completada',
    'sub.btn.download':'Descargar subtitles.srt',
    'sub.btn.reset':   'Transcribir otro audio',
    // HEIC to JPG page
    'heic.sub':          'Convierte fotos de iPhone en formato HEIC a JPG o PNG. Sin subir nada a ningún servidor.',
    'heic.drop.h':       'Arrastra tus archivos HEIC aquí',
    'heic.drop.hint':    'o haz clic para seleccionar archivos',
    'heic.pick':         'Seleccionar HEIC',
    'heic.format.label': 'Formato de salida',
    'heic.quality.label':'Calidad JPG:',
    'heic.btn':          'Convertir archivos',
    'heic.converting':   'Convirtiendo...',
    'heic.results':      'Archivos convertidos',
    'heic.download':     'Descargar',
    'heic.dlall':        'Descargar todos',
    // SRT to text page
    'srt.sub':         'Convierte archivos de subtítulos SRT a texto puro. Elimina timestamps, números y formato SRT.',
    'srt.drop.h':      'Arrastra tu archivo SRT aquí',
    'srt.drop.hint':   'o haz clic para seleccionar',
    'srt.pick':        'Seleccionar archivo SRT',
    'srt.join.label':  'Unir líneas',
    'srt.join.newline':'Una por línea',
    'srt.join.space':  'Unidas con espacio',
    'srt.join.paragraph':'Párrafos',
    'srt.rmhtml':      'Eliminar etiquetas HTML',
    'srt.btn':         'Extraer texto',
    'srt.result':      'Texto extraído',
    'srt.words':       'palabras',
    'srt.copy':        'Copiar texto',
    'srt.download':    'Descargar .txt',
    // Transcript cleaner page
    'clean.sub':           'Elimina timestamps y formato de transcripciones automáticas. Obtén texto limpio listo para usar.',
    'clean.format.label':  'Formato de origen',
    'clean.format.auto':   'Auto-detectar',
    'clean.input.label':   'Transcripción original',
    'clean.input.placeholder': 'Pega aquí tu transcripción con timestamps...',
    'clean.opt.join':  'Unir líneas en párrafos',
    'clean.opt.trim':  'Eliminar líneas vacías extra',
    'clean.opt.case':  'Capitalizar frases',
    'clean.btn':       'Limpiar transcripción',
    'clean.result':    'Texto limpio',
    'clean.copy':      'Copiar texto',
    'clean.download':  'Descargar .txt',
    'clean.empty':     'Pega una transcripción primero.',
  },
  en: {
    // Nav
    'nav.tools':      'Tools',
    'nav.blog':       'Blog',
    'nav.cta':        'View tools',
    // Home hero
    'hero.badge':     'Free tools, no sign-up required',
    'hero.h1a':       'Web tools',
    'hero.h1b':       'you actually use',
    'hero.sub':       'PDF, images, QR codes, automatic subtitles and more. Fast, free, and hassle-free.',
    'hero.cta1':      'Explore tools',
    'hero.cta2':      'Read the blog',
    'hero.stat1':     'Tools',
    'hero.stat2':     'Free',
    'hero.stat3':     'Sign-ups',
    // Tools section
    'tools.h2':       'All tools',
    'tools.sub':      'No installs. No accounts. Works right in your browser.',
    'tools.available':'Available',
    'tools.soon':     'Coming soon',
    // Tool cards
    'tool.subtitles.name': 'Subtitle Extractor',
    'tool.subtitles.desc': 'Transcribe audio or video to .SRT subtitles with AI. Supports multiple languages.',
    'tool.qr.name':        'QR Generator',
    'tool.qr.desc':        'Create custom QR codes for URLs, WiFi or contacts. Download as PNG.',
    'tool.compress.name':  'Image Compressor',
    'tool.compress.desc':  'Reduce image size up to 90% without visible quality loss. JPG, PNG, WebP.',
    'tool.pdf.name':       'PDF Generator',
    'tool.pdf.desc':       'Convert text or HTML to PDF with one click. Perfect for reports, invoices and documents.',
    'tool.pdfimg.name':    'PDF to Image',
    'tool.pdfimg.desc':    'Convert PDF pages to high-resolution PNG or JPG images right in your browser.',
    'tool.pass.name':      'Password Generator',
    'tool.pass.desc':      'Generate secure and unique passwords with customizable length and character types.',
    'tool.resize.name':    'Image Resizer',
    'tool.resize.desc':    'Resize your images to exact dimensions while keeping the original aspect ratio.',
    'tool.heic.name':      'HEIC to JPG',
    'tool.heic.desc':      'Convert iPhone HEIC photos to JPG or PNG. Nothing is uploaded to any server.',
    'tool.srt.name':       'SRT to Text',
    'tool.srt.desc':       'Extract plain text from SRT subtitle files. Removes timestamps and numbering.',
    'tool.clean.name':     'Clean Transcript',
    'tool.clean.desc':     'Remove timestamps from YouTube, Whisper and other transcription tool outputs.',
    'tool.tts.name':       'Text to Speech',
    'tool.tts.desc':       'Convert written text to MP3 audio. Great for video narration or podcasts.',
    // How it works
    'how.h2':   'How does it work?',
    'how.sub':  'Three steps and done. No complications.',
    'how.1.h':  'Choose your tool',
    'how.1.p':  'Select the tool you need from the catalog. No account required.',
    'how.2.h':  'Upload or type',
    'how.2.p':  'Drag your file or write the content. Processing happens in your browser.',
    'how.3.h':  'Download the result',
    'how.3.p':  'Get your processed file instantly. Your data is never stored on any server.',
    // Blog
    'blog.h2':          'From the blog',
    'blog.sub':         'Guides and tutorials to get the most out of every tool.',
    'blog.viewall':     'View all articles',
    'blog.1.cat':       'Tutorials',
    'blog.1.h':         'How to automatically extract subtitles from audio',
    'blog.1.p':         'Learn how to transcribe audio to text and generate .SRT files ready to import in your video editor.',
    'blog.1.time':      '5 min read',
    'blog.2.cat':       'Productivity',
    'blog.2.h':         'How to compress images without losing visible quality',
    'blog.2.p':         'Practical guide to reduce the size of your photos while keeping the sharpness you need.',
    'blog.2.time':      '4 min read',
    'blog.3.cat':       'Tutorials',
    'blog.3.h':         'Create your custom QR code for free in 30 seconds',
    'blog.3.p':         'Generate QR for links, WiFi, contacts or any text. No apps, no sign-up.',
    'blog.3.time':      '3 min read',
    // CTA
    'cta.h2':  'Ready to start?',
    'cta.p':   'Explore all free tools. No account, no limits.',
    'cta.btn': 'View tools →',
    // Footer
    'footer.privacy': 'Privacy',
    // Tool pages common
    'tool.badge':     'Free tool',
    'tool.back':      '← Home',
    // QR page
    'qr.sub':           'Create QR codes for URLs, text, or anything you need. Download as high-quality PNG.',
    'qr.type.label':    'Content type',
    'qr.url.label':     'URL',
    'qr.text.label':    'Text',
    'qr.email.label':   'Email',
    'qr.ssid.label':    'Network name (SSID)',
    'qr.pass.label':    'Password',
    'qr.security.label':'Security',
    'qr.size.label':    'Size (px)',
    'qr.color.label':   'Color',
    'qr.btn.generate':  'Generate QR',
    'qr.preview':       'Your QR code will appear here',
    'qr.btn.download':  'Download PNG',
    // Compressor page
    'compress.sub':          'Reduce your photo size by up to 90% without visible quality loss. JPG, PNG, WebP.',
    'compress.drop.h':       'Drag your images here',
    'compress.drop.p':       'or click to select',
    'compress.drop.btn':     'Select images',
    'compress.quality.label':'Quality (1-100)',
    'compress.maxsize.label':'Max size (MB)',
    'compress.btn':          'Compress images',
    'compress.results':      'Results',
    // PDF Generator page
    'genpdf.sub':           'Write or paste your content and download it as a professional PDF in seconds.',
    'genpdf.config':        'Settings',
    'genpdf.title.label':   'Document title',
    'genpdf.pagesize.label':'Page size',
    'genpdf.orient.label':  'Orientation',
    'genpdf.portrait':      'Portrait',
    'genpdf.landscape':     'Landscape',
    'genpdf.fontsize.label':'Font size',
    'genpdf.margin.label':  'Margins (mm)',
    'genpdf.btn':           'Generate PDF',
    'genpdf.content.label': 'Document content',
    'genpdf.chars':         'characters',
    'genpdf.content.note':  'Text is processed entirely in your browser. Nothing is sent to servers.',
    // Password Generator page
    'pass.sub':      'Secure and unique passwords instantly. Nothing leaves your device.',
    'pass.copy.btn': 'Copy',
    'pass.strength': 'Strength',
    'pass.length':   'Length',
    'pass.upper':    'Uppercase (A-Z)',
    'pass.lower':    'Lowercase (a-z)',
    'pass.numbers':  'Numbers (0-9)',
    'pass.symbols':  'Symbols (!@#$)',
    'pass.noambig':  'Exclude ambiguous (0,O,l,1)',
    'pass.btn':      'Generate password',
    'pass.btn.bulk': 'Generate 5 passwords at once',
    'pass.toast':    '✓ Copied to clipboard',
    // PDF to Image page
    'pdfimg.sub':          'Convert PDF pages to high-resolution PNG or JPG. All in your browser, no file uploads.',
    'pdfimg.drop.h':       'Drag your PDF here',
    'pdfimg.drop.p':       'or click to select',
    'pdfimg.drop.btn':     'Select PDF',
    'pdfimg.format.label': 'Format',
    'pdfimg.scale.label':  'Scale (DPI)',
    'pdfimg.pages.label':  'Pages',
    'pdfimg.btn':          'Convert to images',
    'pdfimg.results':      'Converted pages',
    'pdfimg.dlall':        'Download all',
    // Subtitles page
    'sub.api':         '⚠️ The AI server is not available right now. Make sure the service is running.',
    'sub.drop.h':      'Drag your audio here',
    'sub.drop.p':      'or click to select · M4A, MP3, WAV, MP4…',
    'sub.words.label': 'Words per subtitle',
    'sub.model.label': 'Whisper model',
    'sub.lang.label':  'Language (optional)',
    'sub.btn':         'Transcribe audio',
    'sub.result.title':'Transcription complete',
    'sub.btn.download':'Download subtitles.srt',
    'sub.btn.reset':   'Transcribe another audio',
    // HEIC to JPG page
    'heic.sub':          'Convert iPhone HEIC photos to JPG or PNG. Nothing is uploaded to any server.',
    'heic.drop.h':       'Drag your HEIC files here',
    'heic.drop.hint':    'or click to select files',
    'heic.pick':         'Select HEIC files',
    'heic.format.label': 'Output format',
    'heic.quality.label':'JPG quality:',
    'heic.btn':          'Convert files',
    'heic.converting':   'Converting...',
    'heic.results':      'Converted files',
    'heic.download':     'Download',
    'heic.dlall':        'Download all',
    // SRT to text page
    'srt.sub':         'Convert SRT subtitle files to plain text. Removes timestamps, numbers and SRT formatting.',
    'srt.drop.h':      'Drag your SRT file here',
    'srt.drop.hint':   'or click to select',
    'srt.pick':        'Select SRT file',
    'srt.join.label':  'Join lines',
    'srt.join.newline':'One per line',
    'srt.join.space':  'Joined with spaces',
    'srt.join.paragraph':'Paragraphs',
    'srt.rmhtml':      'Remove HTML tags',
    'srt.btn':         'Extract text',
    'srt.result':      'Extracted text',
    'srt.words':       'words',
    'srt.copy':        'Copy text',
    'srt.download':    'Download .txt',
    // Transcript cleaner page
    'clean.sub':           'Remove timestamps and formatting from automatic transcriptions. Get clean, readable text.',
    'clean.format.label':  'Source format',
    'clean.format.auto':   'Auto-detect',
    'clean.input.label':   'Original transcript',
    'clean.input.placeholder': 'Paste your transcript with timestamps here...',
    'clean.opt.join':  'Join lines into paragraphs',
    'clean.opt.trim':  'Remove extra blank lines',
    'clean.opt.case':  'Capitalize sentences',
    'clean.btn':       'Clean transcript',
    'clean.result':    'Clean text',
    'clean.copy':      'Copy text',
    'clean.download':  'Download .txt',
    'clean.empty':     'Please paste a transcript first.',
  }
};

(function () {
  const STORAGE_KEY = 'bci-lang';
  const DEFAULT_LANG = 'es';

  function getLang() {
    return localStorage.getItem(STORAGE_KEY) || DEFAULT_LANG;
  }

  function setLang(lang) {
    localStorage.setItem(STORAGE_KEY, lang);
    applyLang(lang);
    updateToggle(lang);
  }

  function applyLang(lang) {
    const t = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key] !== undefined) el.placeholder = t[key];
    });
    document.documentElement.lang = lang;
  }

  function updateToggle(lang) {
    document.querySelectorAll('.lang-toggle-btn').forEach(btn => {
      btn.textContent = lang === 'es' ? 'EN' : 'ES';
      btn.setAttribute('aria-label', lang === 'es' ? 'Switch to English' : 'Cambiar a Español');
    });
  }

  function init() {
    // Inject toggle button into every .lang-toggle-slot
    document.querySelectorAll('.lang-toggle-slot').forEach(slot => {
      const btn = document.createElement('button');
      btn.className = 'lang-toggle-btn';
      btn.style.cssText = `
        background: rgba(124,58,237,0.12);
        border: 1px solid rgba(124,58,237,0.3);
        color: #a855f7;
        font-family: 'Space Grotesk', sans-serif;
        font-size: 12px;
        font-weight: 700;
        letter-spacing: 0.06em;
        padding: 5px 10px;
        border-radius: 8px;
        cursor: pointer;
        transition: background 0.2s, border-color 0.2s;
        white-space: nowrap;
      `;
      btn.onmouseenter = () => { btn.style.background = 'rgba(124,58,237,0.25)'; btn.style.borderColor = 'rgba(124,58,237,0.6)'; };
      btn.onmouseleave = () => { btn.style.background = 'rgba(124,58,237,0.12)'; btn.style.borderColor = 'rgba(124,58,237,0.3)'; };
      btn.addEventListener('click', () => {
        const current = getLang();
        setLang(current === 'es' ? 'en' : 'es');
      });
      slot.appendChild(btn);
    });

    const lang = getLang();
    applyLang(lang);
    updateToggle(lang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.T = function(key) {
    const lang = getLang();
    const t = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];
    return t[key] !== undefined ? t[key] : key;
  };
})();
