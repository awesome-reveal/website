<script>
  import { Reveal } from "@awesome-reveal/svelte";
</script>

<Reveal as="article">
  {#snippet children({ revealed })}
    {revealed ? "Hello" : "Waiting"}
  {/snippet}
</Reveal>
