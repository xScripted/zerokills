<script lang="ts">
  import type { Clip } from '../data/content';
  export let clips: Clip[] = [];
  let current = 0;
  function move(direction: number) {
    current = (current + direction + clips.length) % clips.length;
  }
</script>

{#if clips.length}
  <div class="slider">
    {#key current}
      <video controls preload="metadata" src={clips[current].url}></video>
    {/key}
    <p>{clips[current].text}</p>
    {#if clips.length > 1}
      <div class="controls">
        <button onclick={() => move(-1)} aria-label="Clip anterior">←</button>
        <span aria-live="polite">{current + 1} / {clips.length}</span>
        <button onclick={() => move(1)} aria-label="Clip siguiente">→</button>
      </div>
    {/if}
  </div>
{:else}
  <p class="empty">No hay clips disponibles por el momento.</p>
{/if}

<style>
  .slider { text-align: center; }
  video { display: block; width: 100%; max-height: 70vh; }
  p { padding: 20px; font-size: 22px; }
  .controls { display: flex; align-items: center; justify-content: center; gap: 20px; }
  button { border: 0; border-radius: 50%; width: 42px; height: 42px; color: white; background: #3700f0; font-size: 24px; cursor: pointer; }
  button:hover { background: #c801ff; }
</style>
