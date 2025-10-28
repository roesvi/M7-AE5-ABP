<template>
  <div>
    <header>
      <h1>Bienvenido a mi aplicación Nuxt.js con SSR</h1>
      <nav>
        <NuxtLink to="/">Inicio</NuxtLink>
        <NuxtLink to="/acerca">Acerca de</NuxtLink>
        <NuxtLink to="/posts">Publicaciones</NuxtLink>
      </nav>
    </header>
    <main>
      <NuxtPage />
    </main>
  </div>
</template>

<style>
:root {
  --primary-color: #2563eb;
  --primary-hover: #1d4ed8;
  --text-color: #1f2937;
  --bg-color: #ffffff;
  --border-color: #e5e7eb;
  --shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  font-size: 16px;
  scroll-behavior: smooth;
}

body {
  font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  line-height: 1.6;
  color: var(--text-color);
  background-color: #f9fafb;
  min-height: 100vh;
}

header {
  background-color: var(--bg-color);
  padding: 1.5rem 0;
  box-shadow: var(--shadow);
  margin-bottom: 2rem;
}

header h1 {
  text-align: center;
  color: var(--primary-color);
  margin-bottom: 1rem;
  font-size: 2rem;
}

nav {
  display: flex;
  justify-content: center;
  gap: 1.5rem;
  padding: 0.5rem 0;
  border-top: 1px solid var(--border-color);
  border-bottom: 1px solid var(--border-color);
}

a {
  color: var(--primary-color);
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  transition: all 0.2s ease;
}

a:hover {
  color: var(--primary-hover);
  background-color: #eff6ff;
}

a.router-link-active {
  font-weight: 600;
  color: var(--primary-hover);
}

main {
  background-color: var(--bg-color);
  border-radius: 0.5rem;
  padding: 2rem;
  box-shadow: var(--shadow);
  margin-bottom: 2rem;
}

/* Estilos responsivos */
@media (max-width: 768px) {
  html {
    font-size: 14px;
  }
  
  nav {
    flex-direction: column;
    align-items: center;
    gap: 0.5rem;
  }
  
  main {
    padding: 1rem;
  }
}
  /* Responsive styles */
</style>
