<script>
  import { site } from '$lib/content.js';
  import { withBasePath } from '$lib/html.js';
</script>

<svelte:head>
  <title>عن الموقع | Go 101 بالعربية</title>
  <meta
    name="description"
    content="عن الترجمة العربية لكتاب Go 101 وترخيصها وإسنادها"
  />
</svelte:head>

<div class="container page">
  <h1>عن الموقع</h1>
  <p class="page__lead">
    هذه ترجمة عربية كاملة لكتاب <strong>Go 101</strong> ومقالاته، وهي قاعدة
    معرفية لتعلّم لغة Go وفهم تفاصيلها الدقيقة.
  </p>

  <p>
    الكتاب الأصلي من تأليف
    <a target="_blank" rel="noopener noreferrer" href="https://x.com/TapirLiu"
      >Tapir Liu</a
    >
    ومنشور مجاناً على
    <a target="_blank" rel="noopener noreferrer" href="https://go101.org"
      >go101.org</a
    >، وشيفرته المصدرية على
    <a
      target="_blank"
      rel="noopener noreferrer"
      href="https://github.com/go101/go101">GitHub</a
    >.
  </p>

  <div class="license-note">
    <p>
      وفقاً لترخيص المؤلف، يُسمح بإعادة نشر الترجمات غير الصينية والإنجليزية
      بشرط وجود روابط واضحة في كل صفحة إلى:
    </p>
    <ul>
      <li>
        <a target="_blank" rel="noopener noreferrer" href="https://go101.org"
          >https://go101.org</a
        >
      </li>
      <li>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.tapirgames.com">https://www.tapirgames.com</a
        >
      </li>
      <li>
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://x.com/TapirLiu">https://x.com/TapirLiu</a
        >
      </li>
    </ul>
    <p>
      هذه الروابط موجودة في تذييل كل صفحات الموقع، مع الإسناد الكامل للمؤلف. هذه
      الترجمة غير رسمية وغير تجارية.
    </p>
  </div>

  <p>
    <a class="button" href={withBasePath('/')}>تصفّح المحتويات</a>
  </p>
</div>
