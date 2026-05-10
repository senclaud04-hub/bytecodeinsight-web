// Shared nav/footer injector
const NAV = `
<nav class="nav-blur fixed top-0 left-0 right-0 z-50">
  <div class="max-w-6xl mx-auto px-6 flex items-center justify-between h-16">
    <a href="/" class="flex items-center gap-2">
      <div class="w-7 h-7 rounded-lg btn-primary flex items-center justify-center text-white font-display font-bold text-sm">B</div>
      <span class="font-display font-semibold text-white tracking-tight">ByteCode<span class="gradient-text">Insight</span></span>
    </a>
    <div class="hidden md:flex items-center gap-8 text-sm text-slate-400">
      <a href="/herramientas/" class="hover:text-white transition-colors">Herramientas</a>
      <a href="/blog/" class="hover:text-white transition-colors">Blog</a>
    </div>
    <a href="/herramientas/" class="btn-primary text-white text-sm font-medium px-4 py-2 rounded-lg">
      Ver herramientas
    </a>
  </div>
</nav>`;

const FOOTER = `
<footer class="py-12 px-6 mt-16">
  <div class="max-w-6xl mx-auto">
    <div class="flex flex-col md:flex-row items-center justify-between gap-6">
      <div class="flex items-center gap-2">
        <div class="w-7 h-7 rounded-lg btn-primary flex items-center justify-center text-white font-display font-bold text-sm">B</div>
        <span class="font-display font-semibold text-white">ByteCode<span class="gradient-text">Insight</span></span>
      </div>
      <nav class="flex flex-wrap justify-center gap-6 text-sm text-slate-500">
        <a href="/herramientas/" class="hover:text-slate-300 transition-colors">Herramientas</a>
        <a href="/blog/" class="hover:text-slate-300 transition-colors">Blog</a>
        <a href="/privacidad.html" class="hover:text-slate-300 transition-colors">Privacidad</a>
      </nav>
      <p class="text-slate-600 text-sm">© 2026 ByteCode Insight</p>
    </div>
  </div>
</footer>`;

document.body.insertAdjacentHTML('afterbegin', NAV);
document.body.insertAdjacentHTML('beforeend', FOOTER);
