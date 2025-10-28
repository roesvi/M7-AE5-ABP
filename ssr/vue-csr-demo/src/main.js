import { createApp } from 'vue'
import { createRouter, createWebHistory } from 'vue-router'
import App from './App.vue'
import Home from './views/Home.vue'
import About from './views/About.vue'
import Posts from './views/Posts.vue'
import PostDetail from './views/PostDetail.vue'

const routes = [
  { 
    path: '/', 
    component: Home,
    meta: { title: 'Inicio - Blog CSR' }
  },
  { 
    path: '/acerca', 
    component: About,
    meta: { title: 'Acerca de - Blog CSR' }
  },
  { 
    path: '/posts', 
    component: Posts,
    meta: { title: 'Publicaciones - Blog CSR' }
  },
  { 
    path: '/posts/:id', 
    component: PostDetail,
    name: 'post-detail',
    props: true,
    meta: { title: 'Cargando... - Blog CSR' }
  },
  {
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]; // Added missing semicolon and closing bracket

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Actualizar el título de la página al cambiar de ruta
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Blog CSR'
  next()
})

const app = createApp(App)
app.use(router)
app.mount('#app')
