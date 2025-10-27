<template>
  <div class="px-4 py-6 sm:px-0">
    <h2 class="text-3xl font-bold text-gray-900 mb-6">Dashboard</h2>
    
    <!-- Stats Cards -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center">
          <div class="p-3 bg-green-100 rounded-lg">
            <svg class="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Ingresos</p>
            <p class="text-2xl font-semibold text-green-600">${{ income }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center">
          <div class="p-3 bg-red-100 rounded-lg">
            <svg class="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M20 12H4"></path>
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Gastos</p>
            <p class="text-2xl font-semibold text-red-600">${{ expenses }}</p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center">
          <div class="p-3 bg-blue-100 rounded-lg">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Balance</p>
            <p class="text-2xl font-semibold" :class="balance >= 0 ? 'text-green-600' : 'text-red-600'">
              ${{ balance }}
            </p>
          </div>
        </div>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center">
          <div class="p-3 bg-purple-100 rounded-lg">
            <svg class="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
            </svg>
          </div>
          <div class="ml-4">
            <p class="text-sm font-medium text-gray-600">Presupuesto</p>
            <p class="text-2xl font-semibold text-purple-600">${{ budget }}</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Transactions -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <div class="px-6 py-4 border-b border-gray-200">
        <h3 class="text-lg font-semibold text-gray-900">Transacciones Recientes</h3>
      </div>
      <div class="p-6">
        <div v-if="recentTransactions.length === 0" class="text-center py-8">
          <p class="text-gray-500">No hay transacciones registradas</p>
          <router-link to="/transactions" class="mt-4 inline-block text-indigo-600 hover:text-indigo-800">
            Agregar primera transacción
          </router-link>
        </div>
        <div v-else class="space-y-4">
          <div
            v-for="transaction in recentTransactions"
            :key="transaction.id"
            class="flex items-center justify-between p-4 border border-gray-200 rounded-lg hover:bg-gray-50"
          >
            <div class="flex items-center">
              <div :class="['p-2 rounded-lg', transaction.type === 'income' ? 'bg-green-100' : 'bg-red-100']">
                <svg class="w-5 h-5" :class="transaction.type === 'income' ? 'text-green-600' : 'text-red-600'" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" :d="transaction.type === 'income' ? 'M12 4v16m8-8H4' : 'M20 12H4'"></path>
                </svg>
              </div>
              <div class="ml-4">
                <p class="font-medium text-gray-900">{{ transaction.description }}</p>
                <p class="text-sm text-gray-500">{{ transaction.category }}</p>
              </div>
            </div>
            <div class="text-right">
              <p :class="['text-lg font-semibold', transaction.type === 'income' ? 'text-green-600' : 'text-red-600']">
                {{ transaction.type === 'income' ? '+' : '-' }}${{ transaction.amount }}
              </p>
              <p class="text-sm text-gray-500">{{ formatDate(transaction.date) }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { supabase } from '../lib/supabase'

export default {
  name: 'Dashboard',
  setup() {
    const income = ref(0)
    const expenses = ref(0)
    const budget = ref(0)
    const recentTransactions = ref([])

    const balance = computed(() => income.value - expenses.value)

    const fetchDashboardData = async () => {
      try {
        const { data: transactions, error } = await supabase
          .from('transactions')
          .select('*')
          .order('date', { ascending: false })
          .limit(5)

        if (error) throw error

        if (transactions) {
          recentTransactions.value = transactions
          
          const incomeTransactions = transactions.filter(t => t.type === 'income')
          const expenseTransactions = transactions.filter(t => t.type === 'expense')
          
          income.value = incomeTransactions.reduce((sum, t) => sum + t.amount, 0)
          expenses.value = expenseTransactions.reduce((sum, t) => sum + t.amount, 0)
        }
      } catch (error) {
        console.error('Error fetching dashboard data:', error)
      }
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('es-ES', { day: 'numeric', month: 'short' })
    }

    onMounted(() => {
      fetchDashboardData()
    })

    return {
      income,
      expenses,
      budget,
      balance,
      recentTransactions,
      formatDate
    }
  }
}
</script>
