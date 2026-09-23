<script>
  import { groups, groupPath, articlePath, site } from '$lib/content.js';
</script>

<svelte:head>
  <title>Go 101 - النسخة العربية الكاملة</title>
  <meta
    name="description"
    content="الترجمة العربية الكاملة لكتاب Go 101: أساسيات لغة Go، تفاصيلها، تحسيناتها، أجناسها العامة، اختباراتها والمزيد."
  />
</svelte:head>

<section class="hero">
  <div class="container hero__inner">
    <div>
      <h1 class="hero__title">Go 101</h1>
      <p class="hero__subtitle">
        {site.subtitle} — ترجمة عربية كاملة للكتاب والمقالات
      </p>
      <p>
        كتاب يركّز على صياغة لغة Go ودلالاتها وكل ما يتصل بوقت التشغيل، ويهدف إلى
        مساعدة مطوّري Go على فهم اللغة فهماً عميقاً وشاملاً. يضم الكتاب مئات
        الأمثلة، وأكثر من مئة تفصيل دقيق كثير منها لا تجده في التوثيق الرسمي.
      </p>
      <div class="hero__actions">
        <a class="button" href={articlePath('fundamentals', 'introduction')}
          >ابدأ من المقدمة</a
        >
        <a class="button button--outline" href={groupPath('fundamentals')}
          >فهرس الكتاب</a
        >
      </div>
    </div>
    <div class="hero__card">
      <strong>Go 101</strong>
      <p>
        الكتاب الأصلي من تأليف
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://x.com/TapirLiu">@TapirLiu</a
        >
        ومنشور مجاناً على
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://go101.org">go101.org</a
        >.
      </p>
      <p>
        هذه ترجمة عربية غير رسمية أُعدّت بإذن الترخيص، مع الإسناد الكامل والروابط
        المطلوبة.
      </p>
    </div>
  </div>
</section>

<div class="container">
  <h2 class="section-title">أقسام الموقع</h2>
  <div class="groups-grid">
    {#each groups as group}
      <a class="group-card" href={groupPath(group.key)}>
        <h3 class="group-card__title">{group.title}</h3>
        <p class="group-card__description">{group.description}</p>
        <p class="group-card__meta">{group.articles.length} مقالاً</p>
      </a>
    {/each}
  </div>

  <h2 class="section-title">فهرس الكتاب الأساسي</h2>
  <ul class="toc-list">
    {#each groups[0]?.articles || [] as article, index}
      <li>
        <a href={articlePath('fundamentals', article.slug)}>
          <span class="toc-list__index">{index + 1}</span>
          <span>{article.title}</span>
        </a>
      </li>
    {/each}
  </ul>
</div>
