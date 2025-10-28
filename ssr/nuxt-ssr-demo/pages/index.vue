<template>
  <div>
    <h2>Página de Inicio</h2>
    <p>Esta es una página renderizada en el servidor con Nuxt.js</p>
    <p>El contenido de esta página es generado en el servidor antes de ser enviado al cliente.</p>
    <div class="features">
      <h3>Ventajas de SSR con Nuxt.js:</h3>
      <ul>
        <li>Mejor SEO (los motores de búsqueda pueden indexar el contenido)</li>
        <li>Mejor rendimiento en dispositivos lentos</li>
        <li>Mejor experiencia de usuario con carga más rápida del contenido inicial</li>
        <li>Contenido visible incluso con JavaScript deshabilitado</li>
      </ul>
    </div>
  </div>
</template>

<script setup>
// Este es un componente de página en Nuxt.js
// El contenido se renderiza en el servidor por defecto
</script>

<style scoped>
.features {
  margin-top: 20px;
  padding: 15px;
  background-color: #f3f4f6;
  border-radius: 8px;
}

ul {
  padding-left: 20px;
}

li {
  margin-bottom: 8px;
}
</style>
