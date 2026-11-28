<script>
  import { Cascade } from "@awesome-reveal/svelte";

  let { text } = $props();
</script>

<Cascade as="h2" aria-label={text} from={{ opacity: 0 }} interval={40}>
  {#each Array.from(text) as letter, index (index)}
    <span aria-hidden="true">{letter}</span>
  {/each}
</Cascade>
