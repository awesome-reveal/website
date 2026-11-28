<script>
  import { Reveal } from "@awesome-reveal/svelte";

  let { posts } = $props();
</script>

<ul class="posts">
  {#each posts as post (post.id)}
    <Reveal as="li">{post.title}</Reveal>
  {/each}
</ul>
