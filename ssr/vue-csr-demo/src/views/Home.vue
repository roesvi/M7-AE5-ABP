<template>
  <div class="home-container">
    <h1>Bienvenido al Blog (CSR)</h1>
    <p class="lead">Esta es una aplicación de una sola página (SPA) construida con Vue.js 3</p>
    
    <div class="cta-section">
      <h2>Explora nuestras publicaciones</h2>
      <p>Descubre artículos interesantes sobre desarrollo web, Vue.js y más.</p>
      <router-link to="/posts" class="cta-button">Ver publicaciones</router-link>
    </div>
    
    <div class="features">
      <h2>Características de una SPA (Single Page Application)</h2>
      <div class="features-grid">
        <div class="feature-card">
          <h3>Renderizado en el Cliente</h3>
          <p>El contenido se genera dinámicamente en el navegador usando JavaScript.</p>
        </div>
        <div class="feature-card">
          <h3>Navegación Fluida</h3>
          <p>Cambio entre vistas sin recargar la página completa.</p>
        </div>
        <div class="feature-card">
          <h3>Interactividad Mejorada</h3>
          <p>Experiencia de usuario más rápida y receptiva.</p>
        </div>
      </div>
    </div>
    
    <div class="comparison">
      <h2>CSR vs SSR</h2>
      <p>Esta aplicación utiliza renderizado del lado del cliente (CSR). Para ver la versión con renderizado del lado del servidor (SSR), visita la versión de Nuxt.js.</p>
      <ul class="comparison-list">
        <li><strong>Ventajas de CSR:</strong> Interactividad inmediata después de la carga inicial, menor carga en el servidor.</li>
        <li><strong>Desventajas de CSR:</strong> Tiempo de carga inicial más largo, peor SEO sin configuración adicional.</li>
      </ul>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home-container {
  max-width: 1000px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  color: #2c3e50;
  text-align: center;
  margin-bottom: 20px;
}

.lead {
  font-size: 1.2rem;
  text-align: center;
  color: #666;
  margin-bottom: 40px;
}

.cta-section {
  text-align: center;
  padding: 40px 20px;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4e8eb 100%);
  border-radius: 10px;
  margin-bottom: 40px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}

.cta-section h2 {
  color: #2c3e50;
  margin-bottom: 15px;
}

.cta-button {
  display: inline-block;
  background-color: #3498db;
  color: white;
  padding: 12px 30px;
  border-radius: 50px;
  text-decoration: none;
  font-weight: 600;
  margin-top: 20px;
  transition: all 0.3s ease;
  border: 2px solid #3498db;
}

.cta-button:hover {
  background-color: transparent;
  color: #3498db;
}

.features {
  margin: 60px 0;
}

.features h2 {
  text-align: center;
  color: #2c3e50;
  margin-bottom: 40px;
  position: relative;
  padding-bottom: 15px;
}

.features h2::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 80px;
  height: 3px;
  background-color: #3498db;
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 30px;
  margin-top: 30px;
}

.feature-card {
  background: white;
  border-radius: 10px;
  padding: 25px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
}

.feature-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
}

.feature-card h3 {
  color: #2c3e50;
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 1.3rem;
}

.feature-card p {
  color: #666;
  line-height: 1.6;
  margin: 0;
}

.comparison {
  background-color: #f8f9fa;
  padding: 30px;
  border-radius: 10px;
  margin-top: 40px;
}

.comparison h2 {
  color: #2c3e50;
  text-align: center;
  margin-bottom: 20px;
}

.comparison p {
  color: #555;
  line-height: 1.7;
  margin-bottom: 20px;
}

.comparison-list {
  padding-left: 20px;
}

.comparison-list li {
  margin-bottom: 10px;
  line-height: 1.6;
  color: #444;
}

/* Estilos responsivos */
@media (max-width: 768px) {
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .cta-section {
    padding: 30px 15px;
  }
  
  .feature-card {
    padding: 20px;
  }
}
</style>
