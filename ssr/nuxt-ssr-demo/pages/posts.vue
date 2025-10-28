<template>
  <div>
    <h2>Publicaciones</h2>
    <p>Esta página muestra datos obtenidos de una API con Nuxt.js SSR.</p>
    
    <div v-if="pending">Cargando publicaciones...</div>
    <div v-else-if="error">Error al cargar las publicaciones: {{ error.message }}</div>
    <div v-else class="posts-grid">
      <div v-for="post in posts" :key="post.id" class="post-card">
        <h3>{{ post.title }}</h3>
        <p>{{ post.body }}</p>
        <span class="post-id">ID: {{ post.id }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
// Usando useAsyncData para obtener datos en el servidor
const { data: posts, pending, error } = await useAsyncData(
  'posts',
  () => $fetch('https://jsonplaceholder.typicode.com/posts?_limit=10')
)
</script>

<style scoped>
.posts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.post-card {
  padding: 15px;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  background-color: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
  transition: transform 0.2s, box-shadow 0.2s;
}

.post-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.1);
}

.post-card h3 {
  margin-top: 0;
  color: #1e40af;
  font-size: 1.2em;
}

.post-id {
  display: inline-block;
  margin-top: 10px;
  font-size: 0.8em;
  color: #6b7280;
}
</style>
