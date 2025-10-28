<template>
  <div class="posts-container">
    <h1>Publicaciones del Blog (CSR)</h1>
    <p>Esta página demuestra la carga de datos del lado del cliente con Vue.js</p>
    
    <div v-if="loading" class="loading">
      <div class="spinner"></div>
      <p>Cargando publicaciones...</p>
    </div>
    
    <div v-else-if="error" class="error">
      <p>Error al cargar las publicaciones: {{ error }}</p>
    </div>
    
    <div v-else class="posts-grid">
      <div v-for="post in posts" :key="post.id" class="post-card">
        <h2>{{ post.title }}</h2>
        <p>{{ post.body }}</p>
        <div class="post-meta">
          <span>Publicación #{{ post.id }}</span>
          <router-link :to="`/posts/${post.id}`" class="read-more">Leer más</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PostsView',
  data() {
    return {
      posts: [],
      loading: true,
      error: null
    }
  },
  async created() {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts?_limit=10');
      if (!response.ok) {
        throw new Error('Error al cargar los datos');
      }
      this.posts = await response.json();
    } catch (err) {
      this.error = err.message;
      console.error('Error fetching posts:', err);
    } finally {
      this.loading = false;
    }
  }
}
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
  padding: 40px;
  color: #666;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 15px;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid #f3f3f3;
  border-top: 4px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

.error {
  color: #e74c3c;
  padding: 20px;
  background-color: #fdecea;
  border-radius: 4px;
  margin: 20px 0;
  text-align: center;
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
  margin: 0 0 10px 0;
  color: #2c3e50;
}

.post-card p {
  color: #666;
  line-height: 1.5;
  margin: 0 0 15px 0;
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

/* Estilos responsivos */
@media (max-width: 768px) {
  .posts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
