<script>
  import Icon from "@iconify/svelte";

  // The "dark" class on <html> is the only theme state. It is set before paint
  // (app.html), so CSS picks the right logo and icon without waiting for JS.
  function toggleDarkMode() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }
</script>

<header class="sticky top-0 z-50 border-b border-border bg-bg/80 backdrop-blur">
  <nav class="container flex items-center justify-between py-4">
    <!-- Brand -->
    <a
      class="flex items-center gap-2 sm:gap-3 text-lg font-bold tracking-tight sm:text-xl"
      href="/"
      aria-label="Ran Wright Home"
    >
      <img
        src="/images/brand_logo.svg"
        alt=""
        class="h-6 w-auto sm:h-7 dark:hidden"
      />
      <img
        src="/images/brand_logo_white.svg"
        alt=""
        class="hidden h-6 w-auto sm:h-7 dark:block"
      />
      <span class="whitespace-nowrap">Ran Wright</span>
    </a>

    <!-- Dark mode toggle -->
    <button
      on:click={toggleDarkMode}
      class="rounded-full p-2 text-muted transition-colors hover:bg-surface hover:text-fg focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
      aria-label="Toggle dark mode"
    >
      <Icon icon="octicon:moon-24" class="h-5 w-5 dark:hidden" />
      <Icon icon="octicon:sun-24" class="hidden h-5 w-5 dark:block" />
    </button>
  </nav>
</header>
