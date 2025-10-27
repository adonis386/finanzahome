<template>
  <div id="app" class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex items-center">
            <h1 class="text-2xl font-bold text-indigo-600">💰 Finanzas Familiares</h1>
          </div>
          <div class="flex items-center space-x-4">
            <router-link
              v-for="item in navItems"
              :key="item.path"
              :to="item.path"
              class="text-gray-700 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
              active-class="bg-indigo-50 text-indigo-600"
            >
              {{ item.name }}
            </router-link>
          </div>
        </div>
      </div>
    </nav>
    <main class="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
      <router-view />
    </main>
  </div>
</template>

<script>
export default {
  data() {
    return {
      navItems: [
        { name: 'Dashboard', path: '/' },
        { name: 'Transacciones', path: '/transactions' },
        { name: 'Categorías', path: '/categories' },
        { name: 'Presupuesto', path: '/budget' },
        { name: 'Reportes', path: '/reports' }
      ]
    }
  }
}
</script>
