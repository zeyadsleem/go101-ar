<script>
  import { articlePath, groupPath } from '$lib/content.js';
  import { withBase } from '$lib/html.js';
  import quizMap from '$lib/quiz-map.json';

  let { data } = $props();
  const { group, article, content, prev, next } = $derived(data);

  // quiz container is rendered by the page itself, so it is part of the app and
  // nothing has to be injected after hydration
  const quizFile = $derived.by(() => {
    const key = `/article/${group.key}/${article.slug}/`;
    const file = quizMap.quizzes?.[key];
    if (!file) return null;
    // the page lives three levels below the site root, next to /quiz/
    return '../../../quiz/' + file;
  });

  let activeId = $state('');

  $effect(() => {
    if (!content?.headings?.length) return;
    const elements = content.headings
      .map((heading) => document.getElementById(heading.id))
      .filter(Boolean);

    const onScroll = () => {
      let current = elements[0]?.id || '';
      for (const element of elements) {
        if (element.getBoundingClientRect().top <= 130) {
          current = element.id;
        }
      }
      activeId = current;
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  });
</script>

<svelte:head>
  <title>{article.title} | Go 101 بالعربية</title>
  <meta name="description" content={`${article.title} — ${group.title}`} />
</svelte:head>

<div class="container">
  <div class="article-layout">
    <aside class="toc">
      <p class="toc__title">في هذه الصفحة</p>
      <ul>
        {#each content?.headings || [] as heading}
          <li class:toc__depth-3={heading.depth === 3}>
            <a
              href={`#${heading.id}`}
              class:active={activeId === heading.id}>{heading.text}</a
            >
          </li>
        {/each}
      </ul>
    </aside>

    <article class="article">
      <div class="article__header">
        <p class="article__group">
          <a href={groupPath(group.key)}>{group.title}</a>
        </p>
        <h1>{article.title}</h1>
      </div>

      <div class="article-content">
        {@html withBase(content?.html) || ''}
      </div>

      {#if quizFile}
        <div class="aq-embed" data-quiz={quizFile}></div>
      {/if}

      <div class="prev-next">
        {#if prev}
          <a class="prev" href={articlePath(group.key, prev.slug)}>
            <span class="prev-next__label">السابق</span>
            <span class="prev-next__title">{prev.title}</span>
          </a>
        {:else}
          <a class="prev" href={groupPath(group.key)}>
            <span class="prev-next__label">العودة</span>
            <span class="prev-next__title">فهرس {group.title}</span>
          </a>
        {/if}
        {#if next}
          <a class="next" href={articlePath(group.key, next.slug)}>
            <span class="prev-next__label">التالي</span>
            <span class="prev-next__title">{next.title}</span>
          </a>
        {/if}
      </div>
    </article>
  </div>
</div>
