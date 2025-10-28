<template>
  <div class="bootstrap-vue-view">
    <!-- Navigation Bar -->
    <b-navbar toggleable="lg" type="dark" variant="primary">
      <b-container>
        <b-navbar-brand href="#">BootstrapVue Demo</b-navbar-brand>
        <b-navbar-toggle target="nav-collapse"></b-navbar-toggle>

        <b-collapse id="nav-collapse" is-nav>
          <b-navbar-nav>
            <b-nav-item to="/" active>Inicio</b-nav-item>
            <b-nav-item to="/products">Productos</b-nav-item>
            <b-nav-item to="/about">Acerca de</b-nav-item>
          </b-navbar-nav>

          <b-navbar-nav class="ms-auto">
            <b-nav-form>
              <b-form-input class="me-2" placeholder="Buscar"></b-form-input>
              <b-button variant="light" size="sm">
                <b-icon-search></b-icon-search>
              </b-button>
            </b-nav-form>
          </b-navbar-nav>
        </b-collapse>
      </b-container>
    </b-navbar>

    <!-- Main Content -->
    <b-container class="mt-4">
      <b-row>
        <!-- Sidebar -->
        <b-col md="3">
          <!-- Categories -->
          <b-card no-body class="mb-4">
            <template #header>
              <h5 class="mb-0">Categorías</h5>
            </template>
            <b-card-body>
              <b-form-input 
                v-model="searchCategory" 
                placeholder="Buscar categoría..."
                class="mb-3"
              ></b-form-input>
              <b-list-group flush>
                <b-list-group-item 
                  v-for="category in filteredCategories" 
                  :key="category.id"
                  :active="selectedCategories.includes(category.id)"
                  @click="toggleCategory(category)"
                  button
                >
                  {{ category.name }} ({{ category.count }})
                </b-list-group-item>
              </b-list-group>
            </b-card-body>
            <b-card-footer>
              <b-button 
                variant="primary" 
                block 
                @click="applyFilters"
              >
                Aplicar Filtros
              </b-button>
            </b-card-footer>
          </b-card>

          <!-- Price Range -->
          <b-card no-body class="mb-4">
            <template #header>
              <h5 class="mb-0">Rango de Precio</h5>
            </template>
            <b-card-body>
              <b-form-input
                v-model="priceRange[0]"
                type="range"
                min="0"
                max="1000"
                step="10"
                class="mb-3"
              ></b-form-input>
              <div class="d-flex justify-content-between">
                <span>{{ formatCurrency(priceRange[0]) }}</span>
                <span>{{ formatCurrency(priceRange[1]) }}</span>
              </div>
            </b-card-body>
          </b-card>

          <div class="card">
            <div class="card-header">
              <h5 class="mb-0">Filtros</h5>
            </div>
            <div class="card-body">
              <div class="mb-3">
                <label class="form-label">Rango de precios</label>
                <input type="range" class="form-range" min="0" max="1000" step="10">
                <div class="d-flex justify-content-between">
                  <small>$0</small>
                  <small>$1000</small>
                </div>
              </div>
              <div class="form-check mb-2">
                <input class="form-check-input" type="checkbox" id="inStock">
                <label class="form-check-label" for="inStock">Solo en stock</label>
              </div>
              <div class="form-check mb-2">
                <input class="form-check-input" type="checkbox" id="onSale">
                <label class="form-check-label" for="onSale">En oferta</label>
              </div>
              <button class="btn btn-primary w-100 mt-2">Aplicar filtros</button>
            </div>
          </div>
        </b-col>

        <!-- Main Content -->
        <b-col md="9">
          <div class="d-flex justify-content-between align-items-center mb-4">
            <h2 class="mb-0">Productos Destacados</h2>
            <b-form-select 
              v-model="sortBy" 
              :options="sortOptions"
              class="w-auto"
            ></b-form-select>
          </div>

          <b-row cols="1" cols-md="2" cols-lg="3" class="g-4">
            <b-col v-for="product in filteredProducts" :key="product.id">
              <b-card no-body class="h-100 product-card">
                <b-card-img 
                  :src="product.image" 
                  :alt="product.title"
                  top
                  class="product-image"
                ></b-card-img>
                <b-card-body class="d-flex flex-column">
                  <b-card-title class="h5">{{ product.title }}</b-card-title>
                  <b-card-text class="text-primary font-weight-bold">
                    {{ formatCurrency(product.price) }}
                  </b-card-text>
                  <b-card-text class="text-muted small">
                    {{ product.description }}
                  </b-card-text>
                  <div class="mt-auto pt-3">
                    <b-button 
                      variant="primary" 
                      block 
                      @click="addToCart(product)"
                    >
                      <b-icon-cart-plus class="me-1"></b-icon-cart-plus>
                      Añadir al carrito
                    </b-button>
                  </div>
                </b-card-body>
              </b-card>
            </b-col>
          </b-row>

          <!-- Pagination -->
          <b-pagination
            v-model="currentPage"
            :total-rows="totalProducts"
            :per-page="productsPerPage"
            align="center"
            class="mt-4"
          ></b-pagination>
        </b-col>
      </b-row>
    </b-container>

    <!-- Footer -->
    <b-footer class="bg-primary text-white mt-5">
      <b-container class="py-4">
        <b-row>
          <b-col md="4" class="mb-4 mb-md-0">
            <h5 class="text-uppercase">Sobre Nosotros</h5>
            <p class="mb-0">
              Tienda en línea de ejemplo construida con Vue 3 y BootstrapVue.
            </p>
          </b-col>
          <b-col md="4" class="mb-4 mb-md-0">
            <h5 class="text-uppercase">Enlaces Rápidos</h5>
            <b-list-group flush class="bg-transparent">
              <b-list-group-item to="/" class="bg-transparent text-white border-0 p-1">Inicio</b-list-group-item>
              <b-list-group-item to="/products" class="bg-transparent text-white border-0 p-1">Productos</b-list-group-item>
              <b-list-group-item to="/about" class="bg-transparent text-white border-0 p-1">Acerca de</b-list-group-item>
            </b-list-group>
          </b-col>
          <b-col md="4">
            <h5 class="text-uppercase">Contacto</h5>
            <p class="mb-1">
              <b-icon-envelope class="me-2"></b-icon-envelope>
              contacto@tienda.com
            </p>
            <p class="mb-0">
              <b-icon-telephone class="me-2"></b-icon-telephone>
              +1 234 567 890
            </p>
          </b-col>
        </b-row>
        <hr class="my-4 bg-light">
        <div class="text-center">
          <p class="mb-0">
            &copy; 2025 Tienda BootstrapVue. Todos los derechos reservados.
          </p>
        </div>
      </b-container>
    </b-footer>
  </div>
</template>

<script>
export default {
  name: 'BootstrapVueView',
  data() {
    return {
      searchCategory: '',
      selectedCategories: [],
      sortBy: 'popular',
      currentPage: 1,
      productsPerPage: 9,
      priceRange: [0, 500],
      categories: [
        { id: 1, name: 'Electrónica', count: 24 },
        { id: 2, name: 'Ropa', count: 18 },
        { id: 3, name: 'Hogar', count: 15 },
        { id: 4, name: 'Deportes', count: 12 },
        { id: 5, name: 'Juguetes', count: 8 }
      ],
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
  // ...
  computed: {
    filteredProducts() {
      // ...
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
        // Simular orden por popularidad (podría ser basado en visitas, ventas, etc.)
        filtered.sort((a, b) => b.id - a.id);
      }
      
      return filtered;
    },
    totalProducts() {
      return this.filteredProducts.length;
    },
    sortOptions() {
      return [
        { value: 'popular', text: 'Más populares' },
        { value: 'price_asc', text: 'Precio: menor a mayor' },
        { value: 'price_desc', text: 'Precio: mayor a menor' },
        { value: 'newest', text: 'Más recientes' }
      ];
    }
  },
  methods: {
    formatCurrency(value) {
      return new Intl.NumberFormat('es-AR', { 
        style: 'currency', 
        currency: 'ARS' 
      }).format(value);
    },
    toggleCategory(category) {
      const index = this.selectedCategories.indexOf(category.id);
      if (index === -1) {
        this.selectedCategories.push(category.id);
      } else {
        this.selectedCategories.splice(index, 1);
      }
    },
    applyFilters() {
      // Aquí iría la lógica para aplicar los filtros
      this.$bvToast.toast('Filtros aplicados correctamente', {
        title: 'Éxito',
        variant: 'success',
        solid: true,
        autoHideDelay: 3000
      });
    },
    addToCart(product) {
      // Aquí iría la lógica para agregar al carrito
      this.$bvToast.toast(`${product.title} añadido al carrito`, {
        title: 'Producto añadido',
        variant: 'success',
        solid: true,
        autoHideDelay: 3000
      });
    }
  }
};
</script>

<style scoped>
.bootstrap-vue-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* Estilos para las tarjetas de producto */
.product-card {
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  border: 1px solid rgba(0, 0, 0, 0.125);
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 0.5rem 1rem rgba(0, 0, 0, 0.15) !important;
}

.product-image {
  height: 200px;
  object-fit: cover;
}

/* Estilos para el footer */
footer {
  margin-top: auto;
}

/* Ajustes para la barra de navegación */
.navbar {
  padding: 0.5rem 0;
}

.navbar-brand {
  font-weight: 600;
  font-size: 1.5rem;
}

/* Estilos para el rango de precios */
.range-slider {
  width: 100%;
}

/* Ajustes para los botones */
.btn-primary {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

.btn-primary:hover {
  background-color: #0b5ed7;
  border-color: #0a58ca;
}

/* Ajustes para los checkboxes de categorías */
.list-group-item {
  cursor: pointer;
  transition: background-color 0.2s;
}

.list-group-item:hover {
  background-color: #f8f9fa;
}

.list-group-item.active {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

/* Ajustes responsivos */
@media (max-width: 767.98px) {
  .product-image {
    height: 160px;
  }
  
  .navbar-collapse {
    padding: 1rem 0;
  }
  
  .btn-block {
    width: 100%;
  }
}

/* Estilos para el paginador */
.pagination {
  margin: 2rem 0 0;
}

.page-link {
  color: #0d6efd;
}

.page-item.active .page-link {
  background-color: #0d6efd;
  border-color: #0d6efd;
}

/* Ajustes para los títulos */
h2 {
  color: #333;
  font-weight: 600;
  margin-bottom: 1.5rem;
}

/* Estilos para los formularios */
.form-control:focus, .form-select:focus {
  border-color: #86b7fe;
  box-shadow: 0 0 0 0.25rem rgba(13, 110, 253, 0.25);
}

/* Ajustes para los iconos de redes sociales */
.bi {
  font-size: 1.5rem;
  margin-right: 0.5rem;
}
</style>
