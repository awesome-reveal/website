<script>
  import { Reveal } from "@awesome-reveal/svelte";

  let open = $state(false);
</script>

<button type="button" aria-expanded={open} onclick={() => (open = !open)}>
  Details
</button>
<Reveal when={open} hidden={!open} from={{ opacity: 0 }}>The details.</Reveal>
