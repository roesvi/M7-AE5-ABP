<template>
  <v-app class="vuetify-view">
    <!-- App Bar -->
    <v-app-bar app color="primary" dark>
      <v-app-bar-nav-icon @click="drawer = !drawer"></v-app-bar-nav-icon>
      <v-toolbar-title class="text-h5 font-weight-bold">Vuetify Demo</v-toolbar-title>
      <v-spacer></v-spacer>
      
      <!-- Desktop Search -->
      <v-text-field
        v-model="searchQuery"
        flat
        solo-inverted
        hide-details
        prepend-inner-icon="mdi-magnify"
        label="Buscar"
        class="hidden-sm-and-down ml-4"
        style="max-width: 300px;"
      ></v-text-field>
      
      <v-btn icon class="hidden-sm-and-down">
        <v-icon>mdi-account</v-icon>
      </v-btn>
      <v-btn icon class="mr-2">
        <v-badge color="error" :content="cartItems">
          <v-icon>mdi-cart</v-icon>
        </v-badge>
      </v-btn>
    </v-app-bar>

    <!-- Navigation Drawer -->
    <v-navigation-drawer v-model="drawer" app temporary>
      <v-list>
        <v-list-item>
          <v-list-item-title class="text-h6">Menú</v-list-item-title>
        </v-list-item>

        <v-divider></v-divider>

        <v-list-item
          v-for="item in menuItems"
          :key="item.title"
          :to="item.path"
          link
        >
          <template v-slot:prepend>
            <v-icon :icon="item.icon" class="me-3"></v-icon>
          </template>
          <v-list-item-title>{{ item.title }}</v-list-item-title>
        </v-list-item>
      </v-list>
    </v-navigation-drawer>

    <!-- Main Content -->
    <v-main>
      <v-container class="py-4">
        <v-row>
          <!-- Sidebar -->
          <v-col cols="12" md="3">
            <!-- Categories -->
            <v-card class="mb-4">
              <v-card-title class="text-subtitle-1 font-weight-bold">
                Categorías
              </v-card-title>
              <v-card-text>
                <v-text-field
                  v-model="searchCategory"
                  placeholder="Buscar categoría..."
                  outlined
                  dense
                  hide-details
                  prepend-inner-icon="mdi-magnify"
                  class="mb-3"
                ></v-text-field>
                
                <v-list dense>
                  <v-list-item
                    v-for="category in filteredCategories"
                    :key="category.id"
                    @click="toggleCategory(category)"
                    :class="{ 'primary--text': selectedCategories.includes(category.id) }"
                    class="mb-1"
                  >
                    <v-list-item-content>
                      <v-list-item-title>
                        {{ category.name }} ({{ category.count }})
                      </v-list-item-title>
                    </v-list-item-content>
                  </v-list-item>
                </v-list>
              </v-card-text>
              <v-card-actions class="px-4 pb-4">
                <v-btn
                  color="primary"
                  block
                  @click="applyFilters"
                >
                  Aplicar Filtros
                </v-btn>
              </v-card-actions>
            </v-card>

            <!-- Price Range -->
            <v-card class="mb-4">
              <v-card-title class="text-subtitle-1 font-weight-bold">
                Rango de Precio
              </v-card-title>
              <v-card-text>
                <v-range-slider
                  v-model="priceRange"
                  :max="1000"
                  :min="0"
                  :step="10"
                  hide-details
                  class="px-2"
                  thumb-label="always"
                  :thumb-size="20"
                  :thumb-color="'primary'"
                  track-color="grey lighten-2"
                ></v-range-slider>
                <div class="d-flex justify-space-between mt-2 text-caption">
                  <span>{{ formatCurrency(priceRange[0]) }}</span>
                  <span>{{ formatCurrency(priceRange[1]) }}</span>
                </div>
              </v-card-text>
            </v-card>
          </v-col>

          <!-- Product Grid -->
          <v-col cols="12" md="9">
            <div class="d-flex justify-space-between align-center mb-6">
              <h2 class="text-h4 font-weight-bold">Productos Destacados</h2>
              <v-select
                v-model="sortBy"
                :items="sortOptions"
                label="Ordenar por"
                outlined
                dense
                hide-details
                style="max-width: 250px;"
                prepend-inner-icon="mdi-sort"
              ></v-select>
            </div>

            <v-row dense>
              <v-col
                v-for="product in filteredProducts"
                :key="product.id"
                cols="12"
                sm="6"
                lg="4"
              >
                <v-hover v-slot="{ hover }" close-delay="50">
                  <v-card 
                    class="h-100 d-flex flex-column product-card"
                    :elevation="hover ? 6 : 2"
                    :class="{ 'on-hover': hover }"
                  >
                    <v-img
                      :src="product.image"
                      height="200"
                      class="align-end"
                      gradient="to bottom, rgba(0,0,0,.03), rgba(0,0,0,.1)"
                      cover
                    >
                      <v-card-title class="text-h6 font-weight-bold">
                        {{ product.title }}
                      </v-card-title>
                    </v-img>
                    
                    <v-card-text class="flex-grow-1">
                      <div class="text-h6 primary--text font-weight-bold mb-2">
                        {{ formatCurrency(product.price) }}
                      </div>
                      <div class="text-body-2 text--secondary">
                        {{ product.description }}
                      </div>
                    </v-card-text>
                    
                    <v-card-actions class="px-4 pb-4">
                      <v-btn
                        color="primary"
                        block
                        large
                        @click="addToCart(product)"
                        class="text-subtitle-2"
                      >
                        <v-icon left>mdi-cart-plus</v-icon>
                        Añadir al carrito
                      </v-btn>
                    </v-card-actions>
                  </v-card>
                </v-hover>
              </v-col>
            </v-row>

            <v-pagination
              v-model="currentPage"
              :length="Math.ceil(totalProducts / productsPerPage)"
              :total-visible="5"
              class="mt-8"
              color="primary"
            ></v-pagination>
          </v-col>
        </v-row>
      </v-container>
    </v-main>

    <!-- Footer -->
    <v-footer color="primary" dark padless class="mt-12">
      <v-container class="py-8">
        <v-row>
          <v-col cols="12" md="4" class="mb-4 mb-md-0">
            <h3 class="text-h6 mb-3">Sobre Nosotros</h3>
            <p class="mb-0">Tienda en línea de ejemplo construida con Vue 3 y Vuetify.</p>
          </v-col>
          <v-col cols="12" md="4" class="mb-4 mb-md-0">
            <h3 class="text-h6 mb-3">Enlaces Rápidos</h3>
            <v-list class="pa-0" bg-color="transparent">
              <v-list-item
                v-for="item in footerLinks"
                :key="item.title"
                :to="item.path"
                class="px-0"
                link
                density="compact"
              >
                <template v-slot:prepend>
                  <v-icon :icon="item.icon" size="small" color="white" class="me-2"></v-icon>
                </template>
                <v-list-item-title class="text-body-2 text-white">
                  {{ item.title }}
                </v-list-item-title>
              </v-list-item>
            </v-list>
          </v-col>
          <v-col cols="12" md="4">
            <h3 class="text-h6 mb-3">Contacto</h3>
            <p class="mb-1">
              <v-icon small class="mr-2">mdi-email</v-icon>
              contacto@tienda.com
            </p>
            <p class="mb-0">
              <v-icon small class="mr-2">mdi-phone</v-icon>
              +1 234 567 890
            </p>
          </v-col>
        </v-row>
        <v-divider class="my-4 bg-white opacity-25"></v-divider>
        <div class="text-center">
          <p class="mb-0 text-caption">
            &copy; 2025 Tienda Vuetify. Todos los derechos reservados.
          </p>
        </div>
      </v-container>
    </v-footer>
  </v-app>
</template>

<script>
export default {
  name: 'VuetifyView',
  data() {
    return {
      drawer: false,
      searchQuery: '',
      cartItems: 3,
      searchCategory: '',
      menuItems: [
        { title: 'Inicio', path: '/', icon: 'mdi-home' },
        { title: 'Productos', path: '/products', icon: 'mdi-shopping' },
        { title: 'Acerca de', path: '/about', icon: 'mdi-information' },
      ],
      footerLinks: [
        { title: 'Inicio', path: '/', icon: 'mdi-home' },
        { title: 'Productos', path: '/products', icon: 'mdi-shopping' },
        { title: 'Acerca de', path: '/about', icon: 'mdi-information' },
      ],
      categories: [
        { id: 1, name: 'Electrónica', count: 24 },
        { id: 2, name: 'Ropa', count: 18 },
        { id: 3, name: 'Hogar', count: 15 },
        { id: 4, name: 'Deportes', count: 12 },
        { id: 5, name: 'Juguetes', count: 8 },
      ],
      selectedCategories: [],
      priceRange: [0, 500],
      sortBy: 'popular',
      currentPage: 1,
      productsPerPage: 9,
      products: [
        {
          id: 1,
          title: 'Smartphone X',
          price: 899.99,
          category: 'Electrónica',
          rating: 4.5,
          description: 'Último modelo con cámara de alta resolución',
          inStock: true,
          image: 'https://picsum.photos/seed/smartphone/400/300',
          categoryId: 1
        },
        {
          id: 2,
          title: 'Laptop Pro',
          price: 1299.99,
          category: 'Electrónica',
          rating: 4.8,
          description: 'Alto rendimiento para profesionales',
          inStock: true,
          image: 'https://picsum.photos/seed/laptop/400/300',
          categoryId: 1
        },
        {
          id: 3,
          title: 'Zapatillas Deportivas',
          price: 89.99,
          category: 'Deportes',
          rating: 4.3,
          description: 'Cómodas y ligeras para correr',
          inStock: true,
          image: 'https://picsum.photos/seed/shoes/400/300',
          categoryId: 4
        },
        {
          id: 4,
          title: 'Auriculares Inalámbricos',
          price: 149.99,
          category: 'Electrónica',
          rating: 4.6,
          description: 'Sonido envolvente y cancelación de ruido',
          inStock: true,
          image: 'https://picsum.photos/seed/headphones/400/300',
          categoryId: 1
        },
        {
          id: 5,
          title: 'Camiseta Básica',
          price: 24.99,
          category: 'Ropa',
          rating: 4.0,
          description: 'Cómoda y transpirable',
          inStock: true,
          image: 'https://picsum.photos/seed/tshirt/400/300',
          categoryId: 2
        },
        {
          id: 6,
          title: 'Juego de Mesa',
          price: 49.99,
          category: 'Juguetes',
          rating: 4.7,
          description: 'Diversión para toda la familia',
          inStock: true,
          image: 'https://picsum.photos/seed/boardgame/400/300',
          categoryId: 5
        },
        {
          id: 7,
          title: 'Sofá de Tela',
          price: 599.99,
          category: 'Hogar',
          rating: 4.4,
          description: 'Cómodo y espacioso',
          inStock: true,
          image: 'https://picsum.photos/seed/sofa/400/300',
          categoryId: 3
        },
        {
          id: 8,
          title: 'Cámara Digital',
          price: 349.99,
          category: 'Electrónica',
          rating: 4.6,
          description: 'Captura momentos inolvidables',
          inStock: true,
          image: 'https://picsum.photos/seed/camera/400/300',
          categoryId: 1
        },
        {
          id: 9,
          title: 'Balón de Fútbol',
          price: 29.99,
          category: 'Deportes',
          rating: 4.2,
          description: 'Tamaño y peso oficial',
          inStock: true,
          image: 'https://picsum.photos/seed/soccerball/400/300',
          categoryId: 4
        }
      ]
    };
  },
  computed: {
    filteredCategories() {
      if (!this.searchCategory) return this.categories;
      const search = this.searchCategory.toLowerCase();
      return this.categories.filter(cat => 
        cat.name.toLowerCase().includes(search)
      );
    },
    filteredProducts() {
      // Filtrado por categoría
      let filtered = this.products;
      
      if (this.selectedCategories.length > 0) {
        filtered = filtered.filter(product => 
          this.selectedCategories.includes(product.categoryId)
        );
      }
      
      // Filtrado por rango de precio
      filtered = filtered.filter(
        product => 
          product.price >= this.priceRange[0] && 
          product.price <= this.priceRange[1]
      );
      
      // Ordenamiento
      const [sortField, sortOrder] = this.sortBy.split('_');
      
      if (sortField === 'price') {
        filtered.sort((a, b) => 
          sortOrder === 'asc' 
            ? a.price - b.price 
            : b.price - a.price
        );
      } else if (sortField === 'popular') {
        // Simular orden por popularidad
        filtered.sort((a, b) => b.id - a.id);
      }
      
      return filtered;
    },
    totalProducts() {
      return this.filteredProducts.length;
    },
    sortOptions() {
      return [
        { text: 'Más populares', value: 'popular' },
        { text: 'Precio: menor a mayor', value: 'price_asc' },
        { text: 'Precio: mayor a menor', value: 'price_desc' },
        { text: 'Más recientes', value: 'newest' },
      ];
    }
  },
  methods: {
    toggleCategory(category) {
      const index = this.selectedCategories.indexOf(category.id);
      if (index === -1) {
        this.selectedCategories.push(category.id);
      } else {
        this.selectedCategories.splice(index, 1);
      }
    },
    applyFilters() {
      // Lógica para aplicar filtros
      this.$toast.success('Filtros aplicados correctamente', {
        position: 'bottom-right',
        timeout: 3000,
      });
    },
    addToCart(product) {
      // Lógica para agregar al carrito
      this.$toast.success(`${product.title} añadido al carrito`, {
        position: 'bottom-right',
        timeout: 3000,
      });
      this.cartItems++;
    },
    formatCurrency(value) {
      return new Intl.NumberFormat('es-AR', { 
        style: 'currency', 
        currency: 'ARS' 
      }).format(value);
    }
  }
};
</script>

<style scoped>
.vuetify-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background-color: #f5f5f5;
}

.v-application--wrap {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.v-main {
  flex: 1 0 auto;
  background-color: #f5f5f5;
}

/* Estilos para las tarjetas de productos */
.product-card {
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.5, 1);
  height: 100%;
  display: flex;
  flex-direction: column;
  border-radius: 8px;
  overflow: hidden;
  background: #ffffff;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04) !important;
}

/* Ajustes para las imágenes de productos */
.v-image {
  transition: transform 0.3s ease;
}

.product-card:hover .v-image {
  transform: scale(1.03);
}

/* Ajustes para el menú de categorías */
.v-list-item {
  cursor: pointer;
  transition: all 0.2s ease;
  border-radius: 4px;
  margin-bottom: 4px;
}

.v-list-item:last-child {
  margin-bottom: 0;
}

.v-list-item:hover {
  background-color: rgba(13, 110, 253, 0.05) !important;
}

.v-list-item--active {
  background-color: rgba(13, 110, 253, 0.1) !important;
  color: #0d6efd !important;
}

/* Ajustes para el rango de precios */
.v-slider--horizontal {
  margin: 16px 8px 36px;
}

.v-slider__thumb-label {
  font-size: 0.75rem;
}

/* Ajustes para el paginador */
.v-pagination {
  justify-content: center;
  margin-top: 3rem;
}

/* Ajustes para los botones */
.v-btn {
  text-transform: none;
  letter-spacing: normal;
  font-weight: 500;
}

/* Ajustes para los títulos */
h2 {
  color: #1a237e;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

/* Ajustes para los formularios */
.v-text-field.v-text-field--enclosed .v-text-field__details,
.v-input--selection-controls {
  margin-bottom: 0;
}

/* Ajustes para el footer */
.v-footer {
  padding: 3rem 0 2rem;
  background-color: #1a237e !important;
}

.v-footer a {
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  transition: color 0.2s;
}

.v-footer a:hover {
  color: #fff;
  text-decoration: underline;
}

/* Ajustes responsivos */
@media (max-width: 959px) {
  .v-slider--horizontal {
    margin: 16px 16px 36px;
  }
  
  .product-card {
    margin-bottom: 1rem;
  }
}

/* Transiciones suaves */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter, .fade-leave-to {
  opacity: 0;
}
</style>
