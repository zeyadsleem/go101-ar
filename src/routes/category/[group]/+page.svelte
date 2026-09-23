<script>
  import { articlePath } from '$lib/content.js';

  let { data } = $props();
</script>

<svelte:head>
  <title>{data.group.title} | Go 101 بالعربية</title>
  <meta name="description" content={data.group.description} />
</svelte:head>

<div class="container page">
  <h1>{data.group.title}</h1>
  <p class="page__lead">{data.group.description}</p>

  <ul class="toc-list">
    {#each data.group.articles as article, index}
      <li>
        <a href={articlePath(data.group.key, article.slug)}>
          <span class="toc-list__index">{index + 1}</span>
          <span>{article.title}</span>
        </a>
      </li>
    {/each}
  </ul>
</div>
