<script>
  import 'highlight.js/styles/atom-one-dark.css';
  import '../app.css';
  import '../lib/go101.css';
  import { page } from '$app/state';
  import { site } from '$lib/content.js';
  import { withBasePath } from '$lib/html.js';

  let { children } = $props();
  let menuOpen = $state(false);

  const navItems = [
    { href: withBasePath('/'), label: 'الرئيسية' },
    { href: withBasePath('/category/fundamentals'), label: 'الكتاب' },
    { href: withBasePath('/about'), label: 'عن الموقع' },
    { href: withBasePath('/search'), label: 'البحث' },
  ];

  let theme = $state('light');

  $effect(() => {
    if (typeof document === 'undefined') return;
    theme =
      document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  });

  const toggleTheme = () => {
    theme = theme === 'dark' ? 'light' : 'dark';
    if (theme === 'dark') {
      document.documentElement.dataset.theme = 'dark';
    } else {
      delete document.documentElement.dataset.theme;
    }
    try {
      localStorage.setItem('theme', theme);
    } catch (e) {}
  };

  const currentPath = $derived(page.url.pathname);
</script>

<svelte:head>
  <title>{site.title} - النسخة العربية</title>
  <meta
    name="description"
    content="الترجمة العربية الكاملة لكتاب Go 101 ومقالاته: أساسيات لغة Go وتفاصيلها وتحسيناتها."
  />
</svelte:head>

<div class="app">
  <a class="skip-link" href="#main">الانتقال إلى المحتوى</a>
  <header class="site-header">
    <div class="container site-header__inner">
      <a class="logo" href={withBasePath('/')}>
        <span class="logo__title">Go 101</span>
        <span class="logo__subtitle">النسخة العربية</span>
      </a>

      <button
        class="menu-toggle"
        aria-label="قائمة التنقل"
        aria-expanded={menuOpen}
        onclick={() => (menuOpen = !menuOpen)}
      >
        <span></span><span></span><span></span>
      </button>

      <nav class="site-nav" class:site-nav--open={menuOpen}>
        {#each navItems as item}
          <a
            href={item.href}
            class:active={currentPath === item.href ||
              (item.href.endsWith('/category/fundamentals') &&
                currentPath.startsWith('/article/fundamentals'))}
            onclick={() => (menuOpen = false)}>{item.label}</a
          >
        {/each}
        <button class="theme-toggle" onclick={toggleTheme} aria-label="تبديل السمة">
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </nav>
    </div>
  </header>

  <main id="main">
    {@render children()}
  </main>

  <footer class="site-footer">
    <div class="container site-footer__inner">
      <div>
        <p class="site-footer__title">
          {site.title} — النسخة العربية
        </p>
        <p class="site-footer__text">
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://go101.org">Go 101</a
          >
          من تأليف
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://x.com/TapirLiu">@TapirLiu</a
          >. ادعم الكتاب بلعب
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://www.tapirgames.com">ألعاب Tapir</a
          >.
        </p>
        <p class="site-footer__text">
          هذه ترجمة عربية غير رسمية، والمحتوى الأصلي متاح على
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://go101.org/">go101.org</a
          >
          ومستودعه على
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/go101/go101">GitHub</a
          >.
        </p>
      </div>
      <nav class="site-footer__links">
        <a href={withBasePath('/')}>الرئيسية</a>
        <a href={withBasePath('/about')}>عن الموقع</a>
        <a href={withBasePath('/search')}>البحث</a>
      </nav>
    </div>
  </footer>
</div>
