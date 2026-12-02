<script lang="ts">
  let open = false;
  let scrolled = false;
  const links = [
    { href: '/noticias', label: 'NOTICIAS' },
    { href: '/calendario', label: 'CALENDARIO' },
    { href: '/jugadores', label: 'JUGADORES' },
    { href: '/clips', label: 'CLIPS' },
  ];
</script>

<svelte:window onscroll={() => (scrolled = window.scrollY > 20)} />

<header class:open class:scrolled>
  <button class="hamburger" aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open} aria-controls="menu-items" onclick={() => (open = !open)}>
    <span></span><span></span><span></span>
  </button>
  <a class="brand" href="/" aria-label="Zero Kills, inicio"><img src="/img/zklogo.png" alt="" /></a>
  <nav id="menu-items" aria-label="Navegación principal">
    {#each links as link}
      <a href={link.href}>{link.label}</a>
    {/each}
  </nav>
</header>

<style>
  header { position: fixed; top: 0; left: 0; width: 100%; height: 60px; z-index: 100; overflow: hidden; background: linear-gradient(-110deg, #ff00c6, #090979); transition: background .3s, height .3s; }
  header.open { height: 100vh; height: 100dvh; }
  .brand { position: absolute; top: 5px; left: 50%; transform: translateX(-50%); }
  .brand img { width: 50px; height: 50px; object-fit: contain; }
  .hamburger { position: absolute; top: 15px; left: 18px; width: 30px; padding: 3px 0; border: 0; background: transparent; cursor: pointer; }
  .hamburger span { display: block; height: 3px; margin-bottom: 6px; border-radius: 2px; background: white; }
  nav { display: flex; flex-direction: column; gap: 25px; margin: 100px 0 0 70px; font-size: 25px; font-weight: bold; }
  nav a { color: lightgray; text-decoration: none; text-shadow: 0 0 2px black; }
  nav a:hover, nav a:focus-visible { color: white; }
  @media (min-width: 768px) {
    header { background: linear-gradient(0deg, transparent, rgba(0,0,0,.48)); }
    header.open { height: 60px; }
    header.scrolled { background: black; }
    .hamburger { display: none; }
    .brand { left: 30px; top: 10px; transform: none; }
    nav { flex-direction: row; gap: 50px; margin: 18px 0 0 125px; font-size: 17px; }
  }
</style>
