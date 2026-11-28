<script>
  import { Reveal, reveal } from "@awesome-reveal/svelte";

  const log = (element) => console.log("Revealed", element);
</script>

<Reveal onReveal={log}><h2>Pricing</h2></Reveal>
<p {@attach reveal(() => ({ onReveal: log }))}>No wrapper element</p>
