<script lang="ts">
  import { onMount } from "svelte";
  interface Props {
    settings?: any;
    classes?: string;
    children?: import('svelte').Snippet;
  }

  let { settings = {}, classes = "", children }: Props = $props();
  const isBrowser = typeof window !== "undefined";
  let slider = $state();

  onMount(async () => {
    if (isBrowser) {
      console.log("SlickSlider onMount");
      const { default: Jq } = await import("jquery");
      window.$ = Jq;
      await import("slick-carousel");
      window.$(slider).slick(settings);
    }

    return () => {
      if (isBrowser) {
        const Jq = import("jquery").then(({ default: Jq }) => {
          Jq(slider).slick("unslick");
        });
      }
    };
  });
</script>

<div bind:this={slider} class={`${classes}`}>
  {@render children?.()}
</div>
