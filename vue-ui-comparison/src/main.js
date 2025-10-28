import { createApp } from 'vue'
import BootstrapVue3 from 'bootstrap-vue-3'
import 'bootstrap/dist/css/bootstrap.css'
import 'bootstrap-vue-3/dist/bootstrap-vue-3.css'

// Oruga UI with Bulma theme
import Oruga from '@oruga-ui/oruga-next'
import { bulmaConfig } from '@oruga-ui/theme-bulma'
import '@oruga-ui/theme-bulma/dist/bulma.css'

// Vuetify
import 'vuetify/styles'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
import '@mdi/font/css/materialdesignicons.css'


import './style.css'
import App from './App.vue'

// Create Vuetify instance
const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: '#1867C0',
          secondary: '#5CBBF6',
          accent: '#005CAF',
        },
      },
    },
  },
})

// Create and configure the Vue application
const app = createApp(App)

// Use BootstrapVue3, Vuetify, and Oruga
app.use(BootstrapVue3)
app.use(vuetify)
app.use(Oruga, {
  ...bulmaConfig,
  iconPack: 'mdi',
  dialog: {
    confirmText: 'Aceptar',
    cancelText: 'Cancelar'
  },
  notification: {
    duration: 3000
  },
  tooltip: {
    type: 'is-primary',
    animated: true
  },
  input: {
    autocomplete: 'on'
  },
  modal: {
    scroll: 'clip'
  }
})

// Mount the app
app.mount('#app')
