<template>
  <div class="posts-container">
    <h1>Publicaciones del Blog</h1>
    <p>Esta página demuestra la carga de datos en el servidor con Nuxt.js</p>
    
    <div v-if="pending" class="loading">Cargando publicaciones...</div>
    
    <div v-else-if="error" class="error">
      Error al cargar las publicaciones: {{ error.message }}
    </div>
    
    <div v-else class="posts-grid">
      <div v-for="post in posts" :key="post.id" class="post-card">
        <h2>{{ post.title }}</h2>
        <p>{{ post.body }}</p>
        <div class="post-meta">
          <span>Publicación #{{ post.id }}</span>
          <NuxtLink :to="`/posts/${post.id}`" class="read-more">Leer más</NuxtLink>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const { data: posts, pending, error } = await useFetch('https://jsonplaceholder.typicode.com/posts')

// Meta tags para SEO
useHead({
  title: 'Publicaciones del Blog',
  meta: [
    { name: 'description', content: 'Lista de publicaciones del blog con renderizado del lado del servidor' }
  ]
})
</script>

<style scoped>
.posts-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
}

h1 {
  color: #2c3e50;
  margin-bottom: 20px;
}

.loading {
  text-align: center;
  padding: 20px;
  font-style: italic;
  color: #666;
}

.error {
  color: #e74c3c;
  padding: 20px;
  background-color: #fdecea;
  border-radius: 4px;
  margin: 20px 0;
}

.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 30px;
}

.post-card {
  background: white;
  border-radius: 8px;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.post-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.post-card h2 {
  font-size: 1.4rem;
  margin-bottom: 10px;
  color: #2c3e50;
}

.post-card p {
  color: #666;
  line-height: 1.5;
  margin-bottom: 15px;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 0.9rem;
  color: #7f8c8d;
  border-top: 1px solid #eee;
  padding-top: 15px;
  margin-top: 15px;
}

.read-more {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.read-more:hover {
  color: #2980b9;
  text-decoration: underline;
}
</style>
