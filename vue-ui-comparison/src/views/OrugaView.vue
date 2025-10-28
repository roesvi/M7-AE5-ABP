<template>
  <div class="oruga-view">
    <!-- Navigation Bar -->
    <o-navbar class="is-primary" :fixed-top="true">
      <template #brand>
        <o-navbar-item>
          <span class="has-text-white has-text-weight-bold">Oruga UI Demo</span>
        </o-navbar-item>
      </template>

      <template #start>
        <o-navbar-item tag="a" href="#" class="has-text-white">
          Inicio
        </o-navbar-item>
        <o-navbar-item tag="a" href="#" class="has-text-white">
          Productos
        </o-navbar-item>
        <o-navbar-item tag="a" href="#" class="has-text-white">
          Categorías
        </o-navbar-item>
        <o-navbar-item tag="a" href="#" class="has-text-white">
          Ofertas
        </o-navbar-item>
      </template>

      <template #end>
        <o-navbar-item class="is-flex is-align-items-center">
          <o-field class="mr-3">
            <o-input
              v-model="searchQuery"
              placeholder="Buscar productos..."
              size="small"
              rounded
              icon="magnify"
              @keyup.enter="applyFilters"
            ></o-input>
          </o-field>
          <o-button variant="light" size="small" @click="applyFilters">
            <o-icon icon="magnify"></o-icon>
            <span>Buscar</span>
          </o-button>
          <o-button variant="light" size="small" class="ml-2" @click="showCart = true">
            <o-icon icon="cart"></o-icon>
            <span>Carrito</span>
            <o-tag v-if="cartItems.length > 0" rounded variant="danger" class="ml-1">
              {{ cartItems.length }}
            </o-tag>
          </o-button>
        </o-navbar-item>
      </template>
    </o-navbar>

    <!-- Main Content -->
    <section class="section" style="margin-top: 3.25rem;">
      <div class="container">
        <div class="columns">
          <!-- Sidebar -->
          <div class="column is-3">
            <!-- Categories -->
            <o-card class="mb-4">
              <header class="card-header">
                <p class="card-header-title">Categorías</p>
              </header>
              <div class="card-content">
                <div class="content">
                  <o-field>
                    <o-input v-model="searchCategory" placeholder="Buscar categoría..." icon="magnify" rounded>
                    </o-input>
                  </o-field>
                  <o-field v-for="category in filteredCategories" :key="category.id" class="mb-2">
                    <o-checkbox v-model="selectedCategories" :native-value="category.id">
                      {{ category.name }} ({{ category.count }})
                    </o-checkbox>
                  </o-field>
                </div>
              </div>
              <footer class="card-footer">
                <a href="#" class="card-footer-item" @click.prevent="applyFilters">Aplicar Filtros</a>
              </footer>
            </o-card>

            <!-- Price Range -->
            <o-card class="mb-4">
              <header class="card-header">
                <p class="card-header-title">Rango de Precio</p>
              </header>
              <div class="card-content">
                <o-field>
                  <o-slider v-model="priceRange" :min="0" :max="1000" :step="10" :tooltip="true" :tooltip-variant="'primary'">
                  </o-slider>
                </o-field>
                <div class="is-flex is-justify-content-space-between">
                  <span>{{ formatCurrency(priceRange[0]) }}</span>
                  <span>{{ formatCurrency(priceRange[1]) }}</span>
                </div>
              </div>
            </o-card>
          </div>

          <!-- Main Content -->
          <div class="column is-9">
            <!-- Header -->
            <div class="level mb-4">
              <div class="level-left">
                <div class="level-item">
                  <h1 class="title is-4">Productos Destacados</h1>
                </div>
              </div>
              <div class="level-right">
                <div class="level-item">
                  <o-field>
                    <o-select v-model="sortBy" placeholder="Ordenar por" rounded>
                      <option value="popular">Más populares</option>
                      <option value="price_asc">Precio: menor a mayor</option>
                      <option value="price_desc">Precio: mayor a menor</option>
                      <option value="newest">Más recientes</option>
                    </o-select>
                  </o-field>
                </div>
              </div>
            </div>

            <!-- Product Grid -->
            <div class="columns is-multiline">
              <div v-for="product in products" :key="product.id" class="column is-4">
                <o-card class="product-card">
                  <div class="card-image">
                    <figure class="image is-4by3">
                      <img :src="product.image" :alt="product.title">
                    </figure>
                  </div>
                  <div class="card-content">
                    <div class="content">
                      <h3 class="title is-5">{{ product.title }}</h3>
                      <p class="subtitle is-6 has-text-primary">{{ formatCurrency(product.price) }}</p>
                      <p>{{ product.description }}</p>
                      <div class="buttons mt-4">
                        <o-button variant="primary" outlined @click="addToCart(product)">
                          <o-icon icon="cart-plus"></o-icon>
                          <span>Añadir al carrito</span>
                        </o-button>
                        <o-button tag="router-link" :to="'/product/' + product.id" variant="primary" outlined>Ver más</o-button>
                      </div>
                    </div>
                  </div>
                </o-card>
              </div>
            </div>

            <!-- Pagination -->
            <nav class="pagination is-centered" role="navigation" aria-label="pagination">
              <o-pagination
                :total="100"
                :current.sync="currentPage"
                :range-before="2"
                :range-after="2"
                order="is-centered"
                size="small"
                :simple="false"
                :rounded="true"
                :per-page="10"
                aria-next-label="Next page"
                aria-previous-label="Previous page"
                aria-page-label="Page"
                aria-current-label="Current page">
              </o-pagination>
            </nav>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="footer has-background-primary has-text-white">
      <div class="container">
        <div class="columns">
          <div class="column is-4">
            <h3 class="title is-5 has-text-white">Sobre Nosotros</h3>
            <p>Tienda en línea de ejemplo construida con Vue 3 y Oruga UI.</p>
          </div>
          <div class="column is-4">
            <h3 class="title is-5 has-text-white">Enlaces Rápidos</h3>
            <ul>
              <li><a href="#" class="has-text-white">Inicio</a></li>
              <li><a href="#" class="has-text-white">Productos</a></li>
              <li><a href="#" class="has-text-white">Contacto</a></li>
            </ul>
          </div>
          <div class="column is-4">
            <h3 class="title is-5 has-text-white">Contacto</h3>
            <p><o-icon icon="email"></o-icon> contacto@tienda.com</p>
            <p><o-icon icon="phone"></o-icon> +1 234 567 890</p>
          </div>
        </div>
        <div class="has-text-centered mt-5">
          <p>&copy; 2023 Tienda Oruga. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  </div>
</template>

<script>
export default {
  name: 'OrugaView',
  data() {
    return {
      searchQuery: '',
      showCart: false,
      cartItems: [],
      searchCategory: '',
      selectedCategories: [],
      sortBy: 'popular',
      currentPage: 1,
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
        }
      ]
    }
  },
  methods: {
    formatCurrency(value) {
      return new Intl.NumberFormat('es-AR', {
        style: 'currency',
        currency: 'ARS',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      }).format(value);
    },
    selectCategory(category) {
      const index = this.selectedCategories.indexOf(category.id);
      if (index === -1) {
        this.selectedCategories.push(category.id);
      } else {
        this.selectedCategories.splice(index, 1);
      }
      this.applyFilters();
    },
    applyFilters() {
      // Reset to first page when filters change
      this.currentPage = 1;
    },
    addToCart(product) {
      // Aquí iría la lógica para agregar al carrito
      this.$oruga.notification.open({
        message: `${product.title} añadido al carrito`,
        variant: 'success',
        position: 'bottom-right',
        duration: 3000
      });
    }
  }
}
</script>

<style>
.oruga-view {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

.section {
  flex: 1;
  padding: 1.5rem 0;
}

.product-card {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card .card-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.product-card .content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
}

.product-card .buttons {
  margin-top: auto;
}

/* Ajustes para el navbar de Oruga */
.navbar {
  min-height: 3.25rem;
}

/* Ajustes para el footer */
.footer {
  padding: 3rem 1.5rem;
}

/* Ajustes para los cards */
.card {
  border-radius: 0.5rem;
  overflow: hidden;
  box-shadow: 0 2px 3px rgba(10, 10, 10, 0.1), 0 0 0 1px rgba(10, 10, 10, 0.1);
  transition: transform 0.2s, box-shadow 0.2s;
}

.card:hover {
  transform: translateY(-5px);
  box-shadow: 0 4px 6px rgba(10, 10, 10, 0.1), 0 0 0 1px rgba(10, 10, 10, 0.1);
}

/* Ajustes para los botones */
.button.is-primary {
  background-color: #00d1b2;
  border-color: transparent;
  color: #fff;
}

.button.is-primary:hover {
  background-color: #00c4a7;
  border-color: transparent;
  color: #fff;
}

/* Ajustes para el paginador */
.pagination {
  margin-top: 2rem;
}

/* Ajustes para el slider de precios */
.o-slider-track {
  background: #dbdbdb;
}

.o-slider-fill {
  background: #00d1b2;
}

.o-slider-thumb {
  border: 2px solid #00d1b2;
}
</style>
