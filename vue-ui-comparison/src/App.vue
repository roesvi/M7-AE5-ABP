<script>
import BootstrapVueView from './views/BootstrapVueView.vue'
import VuetifyView from './views/VuetifyView.vue'
import OrugaView from './views/OrugaView.vue'

export default {
  name: 'App',
  components: {
    'bootstrap-vue-view': BootstrapVueView,
    'vuetify-view': VuetifyView,
    'oruga-view': OrugaView
  },
  data() {
    return {
      currentView: 'vuetify-view',
      uiLibraries: [
        { id: 'bootstrap', name: 'BootstrapVue', component: 'bootstrap-vue-view' },
        { id: 'vuetify', name: 'Vuetify', component: 'vuetify-view' },
        { id: 'oruga', name: 'Oruga UI', component: 'oruga-view' }
      ]
    }
  },
  methods: {
    switchView(library) {
      this.currentView = library.component;
    }
  }
}
</script>

<template>
  <v-app>
    <v-app-bar app color="primary" dark>
      <v-toolbar-title>Comparación de Librerías UI</v-toolbar-title>
      <v-spacer></v-spacer>
      <v-btn-toggle v-model="currentView" mandatory>
        <v-btn
          v-for="lib in uiLibraries"
          :key="lib.id"
          :value="lib.component"
          variant="text"
          color="white"
          @click="switchView(lib)"
        >
          {{ lib.name }}
        </v-btn>
      </v-btn-toggle>
    </v-app-bar>

    <v-main>
      <v-container fluid>
        <component :is="currentView" />
      </v-container>
    </v-main>
    <v-footer app>
      <v-container>
        <p class="text-center mb-0">
          &copy; 2025 Comparación de Librerías UI - Desarrollado con Vue 3, BootstrapVue, Vuetify y Oruga UI
        </p>
      </v-container>
    </v-footer>
  </v-app>
</template>

<style>
/* Estilos globales */
body {
  font-family: 'Roboto', sans-serif;
  line-height: 1.6;
  color: #333;
}

/* Asegurar que la aplicación ocupe al menos toda la altura de la ventana */
#app {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Estilos para los ejemplos de componentes */
.component-example {
  margin-bottom: 2rem;
  padding: 1.5rem;
  background-color: #f8f9fa;
  border-radius: 4px;
}

.component-example h4 {
  margin-top: 0;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 1px solid #e0e0e0;
}
</style>
