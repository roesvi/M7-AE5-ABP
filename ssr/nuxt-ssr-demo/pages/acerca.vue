<template>
  <div>
    <h2>Acerca de esta Aplicación</h2>
    <p>Esta es una aplicación de demostración que muestra las capacidades de Server-Side Rendering (SSR) con Nuxt.js.</p>
    
    <div class="about-section">
      <h3>¿Qué es SSR?</h3>
      <p>Server-Side Rendering (SSR) es una técnica de renderizado que genera el HTML en el servidor en lugar de hacerlo en el navegador.</p>
      
      <h3>Ventajas de SSR:</h3>
      <ul>
        <li>Mejor SEO: Los motores de búsqueda pueden indexar el contenido fácilmente</li>
        <li>Mejor rendimiento en dispositivos lentos</li>
        <li>Mejor Tiempo para el Primer Contenido Pintado (FCP)</li>
      </ul>
      
      <h3>Desventajas de SSR:</h3>
      <ul>
        <li>Mayor carga en el servidor</li>
        <li>Mayor complejidad en la configuración</li>
        <li>Posible sobrecarga en aplicaciones muy dinámicas</li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.about-section {
  margin-top: 20px;
  padding: 20px;
  background-color: #f8fafc;
  border-radius: 8px;
  border-left: 4px solid #3b82f6;
}

h3 {
  color: #1e40af;
  margin-top: 20px;
}

ul {
  margin: 10px 0;
  padding-left: 25px;
}

li {
  margin-bottom: 8px;
  line-height: 1.5;
}
</style>
