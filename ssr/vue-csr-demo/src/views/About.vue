<template>
  <div class="about-container">
    <div class="about-header">
      <h1>Acerca de este Proyecto</h1>
      <p class="lead">Una aplicación de ejemplo que demuestra las diferencias entre CSR y SSR</p>
    </div>
    
    <div class="about-content">
      <section class="about-section">
        <h2>¿Qué es el Renderizado del Lado del Cliente (CSR)?</h2>
        <p>El renderizado del lado del cliente (CSR) es una técnica donde el navegador descarga el código JavaScript y renderiza la interfaz de usuario dinámicamente. En este enfoque:</p>
        <ul>
          <li>El navegador carga un HTML mínimo</li>
          <li>JavaScript se descarga y ejecuta</li>
          <li>La aplicación se renderiza en el navegador</li>
          <li>Las rutas y navegación se manejan en el cliente</li>
        </ul>
      </section>
      
      <section class="about-section">
        <h2>Ventajas de CSR</h2>
        <div class="features-grid">
          <div class="feature-card">
            <h3>Interactividad Mejorada</h3>
            <p>Mayor capacidad de respuesta después de la carga inicial, con transiciones y animaciones más fluidas.</p>
          </div>
          <div class="feature-card">
            <h3>Menor Carga en el Servidor</h3>
            <p>El servidor solo necesita servir archivos estáticos, reduciendo significativamente la carga del servidor.</p>
          </div>
          <div class="feature-card">
            <h3>Experiencia de Desarrollo</h3>
            <p>Herramientas modernas como Hot Module Replacement (HMR) permiten un desarrollo más rápido.</p>
          </div>
        </div>
      </section>
      
      <section class="about-section">
        <h2>Comparación con SSR</h2>
        <div class="comparison">
          <div class="comparison-item">
            <h3>CSR (Esta Aplicación)</h3>
            <ul>
              <li>✅ Interactividad inmediata después de la carga inicial</li>
              <li>✅ Menor carga en el servidor</li>
              <li>❌ Tiempo de carga inicial más largo</li>
              <li>❌ Desventajas en SEO sin configuración adicional</li>
            </ul>
          </div>
          <div class="comparison-item">
            <h3>SSR (Versión Nuxt.js)</h3>
            <ul>
              <li>✅ Mejor SEO ya que el contenido se sirve ya renderizado</li>
              <li>✅ Mejor rendimiento percibido con carga inicial más rápida</li>
              <li>✅ Mejor para contenido que necesita ser indexado por motores de búsqueda</li>
              <li>❌ Mayor carga en el servidor</li>
            </ul>
          </div>
        </div>
      </section>
      
      <section class="about-section">
        <h2>Tecnologías Utilizadas</h2>
        <div class="tech-stack">
          <div class="tech-item">
            <h3>Vue.js 3</h3>
            <p>Framework progresivo de JavaScript para construir interfaces de usuario.</p>
          </div>
          <div class="tech-item">
            <h3>Vue Router</h3>
            <p>Enrutador oficial para aplicaciones de una sola página (SPA).</p>
          </div>
          <div class="tech-item">
            <h3>Fetch API</h3>
            <p>Para realizar peticiones HTTP y obtener datos de la API.</p>
          </div>
          <div class="tech-item">
            <h3>CSS3</h3>
            <p>Para el diseño responsivo y la interfaz de usuario.</p>
          </div>
        </div>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AboutView',
  mounted() {
    // Actualizar el título de la página
    document.title = 'Acerca de - Blog CSR';
  }
}
</script>

<style scoped>
.about-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

.about-header {
  text-align: center;
  margin-bottom: 3rem;
  padding-bottom: 2rem;
  border-bottom: 1px solid #eee;
}

.about-header h1 {
  color: #2c3e50;
  margin-bottom: 1rem;
  font-size: 2.5rem;
}

.lead {
  font-size: 1.25rem;
  color: #666;
  max-width: 800px;
  margin: 0 auto;
  line-height: 1.6;
}

.about-section {
  margin-bottom: 4rem;
}

.about-section h2 {
  color: #2c3e50;
  margin-bottom: 1.5rem;
  font-size: 1.8rem;
  position: relative;
  padding-bottom: 0.5rem;
}

.about-section h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 60px;
  height: 3px;
  background-color: #3498db;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.feature-card {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid #eee;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
  font-size: 1.3rem;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.comparison {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
  margin-top: 2rem;
}

.comparison-item {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid #eee;
}

.comparison-item h3 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #3498db;
  display: inline-block;
}

.comparison-item ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.comparison-item li {
  margin-bottom: 0.75rem;
  padding-left: 1.5rem;
  position: relative;
  line-height: 1.5;
}

.comparison-item li:before {
  content: '';
  position: absolute;
  left: 0;
  top: 0.5em;
  width: 0.5em;
  height: 0.5em;
  border-radius: 50%;
  background-color: #3498db;
}

.tech-stack {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.tech-item {
  background: white;
  border-radius: 8px;
  padding: 1.5rem;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.05);
  border: 1px solid #eee;
}

.tech-item h3 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 0.75rem;
  font-size: 1.2rem;
}

.tech-item p {
  color: #666;
  margin: 0;
  line-height: 1.6;
}

/* Estilos responsivos */
@media (max-width: 768px) {
  .features-grid,
  .comparison,
  .tech-stack {
    grid-template-columns: 1fr;
  }
  
  .about-header h1 {
    font-size: 2rem;
  }
  
  .lead {
    font-size: 1.1rem;
  }
}
</style>
