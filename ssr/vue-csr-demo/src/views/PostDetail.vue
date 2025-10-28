<template>
  <div class="post-detail">
    <div v-if="loading" class="loading">Cargando publicación...</div>
    
    <div v-else-if="error" class="error">
      Error al cargar la publicación: {{ error }}
    </div>
    
    <div v-else class="post-content">
      <h1>{{ post.title }}</h1>
      <div class="post-body">
        <p>{{ post.body }}</p>
      </div>
      <div class="post-meta">
        <span>Publicación #{{ post.id }}</span>
        <router-link to="/posts" class="back-link">← Volver a las publicaciones</router-link>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'PostDetail',
  props: ['id'],
  data() {
    return {
      post: null,
      loading: true,
      error: null
    }
  },
  async created() {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${this.id}`)
      if (!response.ok) throw new Error('Publicación no encontrada')
      this.post = await response.json()
      document.title = `${this.post.title} | Blog CSR`
    } catch (err) {
      this.error = err.message
      console.error('Error fetching post:', err)
    } finally {
      this.loading = false
    }
  },
  watch: {
    // Handle route changes when navigating between posts
    $route(to) {
      this.loading = true
      this.error = null
      this.fetchPost(to.params.id)
    }
  },
  methods: {
    async fetchPost(id) {
      try {
        const response = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
        if (!response.ok) throw new Error('Publicación no encontrada')
        this.post = await response.json()
        document.title = `${this.post.title} | Blog CSR`
      } catch (err) {
        this.error = err.message
        console.error('Error fetching post:', err)
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.post-detail {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.loading {
  text-align: center;
  padding: 40px;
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

.post-content {
  background: white;
  border-radius: 8px;
  padding: 30px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
}

h1 {
  color: #2c3e50;
  margin-bottom: 20px;
  font-size: 2rem;
}

.post-body {
  line-height: 1.7;
  color: #34495e;
  font-size: 1.1rem;
  margin-bottom: 30px;
}

.post-meta {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 20px;
  border-top: 1px solid #eee;
  margin-top: 20px;
  color: #7f8c8d;
}

.back-link {
  color: #3498db;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.2s;
}

.back-link:hover {
  color: #2980b9;
  text-decoration: underline;
}

/* Estilos responsivos */
@media (max-width: 768px) {
  .post-content {
    padding: 20px;
  }
  
  h1 {
    font-size: 1.6rem;
  }
  
  .post-body {
    font-size: 1rem;
  }
  
  .post-meta {
    flex-direction: column;
    gap: 10px;
    align-items: flex-start;
  }
}
</style>
