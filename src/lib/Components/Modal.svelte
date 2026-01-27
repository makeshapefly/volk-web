<script lang="ts">
  import { run, createBubbler, stopPropagation } from 'svelte/legacy';

  const bubble = createBubbler();
    import Model1 from "./Model/Model1.svelte";

  interface Props {
    open?: boolean;
    children?: import('svelte').Snippet;
  }

  let { open = $bindable(false), children }: Props = $props();

  // Close modal when backdrop is clicked
  function close() {
    open = false;
  }

  // Close modal on Escape key
  const handleKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") close();
  };

  // Listen for Escape key when modal is open
  run(() => {
    if (open) {
      window.addEventListener("keydown", handleKey);
    } else {
      window.removeEventListener("keydown", handleKey);
    }
  });
</script>

<style>
  .modal-backdrop {
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.5);
    display: flex;
    justify-content: center;
    align-items: center;
    z-index: 1000;
  }

  .modal-content {
    background: white;
    padding: 2rem;
    border-radius: 0.5rem;
    max-width: 600px;
    width: 90%;
    position: relative;
  }

  .close-btn {
    position: absolute;
    top: 0.5rem;
    right: 0.5rem;
    background: transparent;
    border: none;
    font-size: 1.5rem;
    cursor: pointer;
  }
</style>

{#if open}
  <div class="modal-backdrop" onclick={close}>
    <div class="modal-content" onclick={stopPropagation(bubble('click'))}>
      <button class="close-btn" onclick={close}>&times;</button>
      {@render children?.()}
    </div>
  </div>
{/if}

