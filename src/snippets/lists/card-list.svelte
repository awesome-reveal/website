<script>
  import { Cascade } from "@awesome-reveal/svelte";

  let { cards } = $props();
</script>

<Cascade as="ul" class="cards" interval={80}>
  {#each cards as card (card.id)}
    <li>{card.title}</li>
  {/each}
</Cascade>
