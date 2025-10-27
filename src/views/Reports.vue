<template>
  <div class="px-4 py-6 sm:px-0">
    <h2 class="text-3xl font-bold text-gray-900 mb-6">Reportes y Análisis IA</h2>

    <!-- Botón para analizar -->
    <div class="mb-6">
      <button
        @click="analyzeWithAI"
        :disabled="loading"
        class="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
      >
        <svg v-if="loading" class="animate-spin h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
        </svg>
        🤖 {{ loading ? 'Analizando con IA...' : 'Analizar Finanzas con IA' }}
      </button>
    </div>

    <!-- Análisis de IA -->
    <div v-if="analysis" class="space-y-4 mb-8">
      <!-- Análisis General -->
      <div class="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg shadow p-6 border border-blue-100">
        <h3 class="text-xl font-semibold text-gray-900 mb-3 flex items-center gap-2">
          <span class="text-2xl">🤖</span>
          Análisis Inteligente
        </h3>
        <p class="text-gray-700 leading-relaxed">{{ analysis.analysis }}</p>
      </div>

      <!-- Alertas -->
      <div v-if="analysis.alerts && analysis.alerts.length > 0" class="bg-red-50 border border-red-200 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-red-800 mb-3 flex items-center gap-2">
          <span class="text-2xl">⚠️</span>
          Alertas
        </h3>
        <ul class="space-y-2">
          <li v-for="(alert, index) in analysis.alerts" :key="index" class="flex items-start gap-2 text-red-700">
            <span class="text-red-500 mt-1">•</span>
            <span>{{ alert }}</span>
          </li>
        </ul>
      </div>

      <!-- Recomendaciones -->
      <div v-if="analysis.recommendations && analysis.recommendations.length > 0" class="bg-green-50 border border-green-200 rounded-lg shadow p-6">
        <h3 class="text-xl font-semibold text-green-800 mb-3 flex items-center gap-2">
          <span class="text-2xl">💡</span>
          Recomendaciones Inteligentes
        </h3>
        <ul class="space-y-3">
          <li v-for="(rec, index) in analysis.recommendations" :key="index" class="flex items-start gap-3 p-3 bg-white rounded-lg border border-green-200">
            <span class="flex-shrink-0 w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center font-semibold">
              {{ index + 1 }}
            </span>
            <span class="text-gray-700">{{ rec }}</span>
          </li>
        </ul>
      </div>
    </div>

    <!-- Estadísticas Rápidas -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-sm font-medium text-gray-600">Gastos del Mes</h3>
          <span class="text-2xl">📊</span>
        </div>
        <p class="text-3xl font-bold text-red-600">${{ monthlyExpenses }}</p>
        <p class="text-sm text-gray-500 mt-1">Promedio diario: ${{ dailyAverage }}</p>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-sm font-medium text-gray-600">Ingresos del Mes</h3>
          <span class="text-2xl">💰</span>
        </div>
        <p class="text-3xl font-bold text-green-600">${{ monthlyIncome }}</p>
        <p class="text-sm text-gray-500 mt-1">{{ transactionsCount }} transacciones</p>
      </div>

      <div class="bg-white rounded-lg shadow p-6">
        <div class="flex items-center justify-between mb-2">
          <h3 class="text-sm font-medium text-gray-600">Tasa de Ahorro</h3>
          <span class="text-2xl">💎</span>
        </div>
        <p class="text-3xl font-bold" :class="savingsRate >= 20 ? 'text-green-600' : savingsRate >= 10 ? 'text-yellow-600' : 'text-red-600'">
          {{ savingsRate }}%
        </p>
        <p class="text-sm text-gray-500 mt-1">{{ savingsRate >= 20 ? 'Excelente!' : savingsRate >= 10 ? 'Bueno' : 'Mejorable' }}</p>
      </div>
    </div>

    <!-- Sin datos -->
    <div v-if="!transactions.length" class="bg-white rounded-lg shadow p-12 text-center">
      <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path>
      </svg>
      <h3 class="mt-2 text-sm font-medium text-gray-900">No hay datos para analizar</h3>
      <p class="mt-1 text-sm text-gray-500">Agrega transacciones para ver análisis inteligentes</p>
    </div>
  </div>
</template>

<script>
import { ref, computed, onMounted } from 'vue'
import { supabase } from '../lib/supabase'
import { analyzeFinances } from '../lib/gemini'

export default {
  name: 'Reports',
  setup() {
    const transactions = ref([])
    const budgets = ref([])
    const analysis = ref(null)
    const loading = ref(false)

    const fetchData = async () => {
      try {
        // Obtener transacciones
        const { data: transactionsData, error: transactionsError } = await supabase
          .from('transactions')
          .select('*')
          .order('date', { ascending: false })

        if (transactionsError) throw transactionsError
        transactions.value = transactionsData || []

        // Obtener presupuestos
        try {
          const { data: budgetsData, error: budgetsError } = await supabase
            .from('budgets')
            .select('*')

          if (!budgetsError) {
            budgets.value = budgetsData || []
          }
        } catch (e) {
          // Tabla budgets puede no existir
          budgets.value = []
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      }
    }

    const analyzeWithAI = async () => {
      if (transactions.value.length === 0) {
        alert('No hay transacciones para analizar')
        return
      }

      loading.value = true
      try {
        const result = await analyzeFinances(transactions.value, budgets.value)
        analysis.value = result
      } catch (error) {
        console.error('Error analyzing with AI:', error)
        alert('Error al analizar con IA. Verifica tu API key de Gemini.')
      } finally {
        loading.value = false
      }
    }

    // Calcular estadísticas
    const monthlyTransactions = computed(() => {
      const now = new Date()
      const currentMonth = now.getMonth()
      const currentYear = now.getFullYear()

      return transactions.value.filter(t => {
        const date = new Date(t.date)
        return date.getMonth() === currentMonth && date.getFullYear() === currentYear
      })
    })

    const monthlyExpenses = computed(() => {
      return monthlyTransactions.value
        .filter(t => t.type === 'expense')
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0)
        .toFixed(2)
    })

    const monthlyIncome = computed(() => {
      return monthlyTransactions.value
        .filter(t => t.type === 'income')
        .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0)
        .toFixed(2)
    })

    const transactionsCount = computed(() => monthlyTransactions.value.length)

    const savingsRate = computed(() => {
      const income = parseFloat(monthlyIncome.value)
      const expenses = parseFloat(monthlyExpenses.value)
      if (income === 0) return 0
      return Math.round(((income - expenses) / income) * 100)
    })

    const dailyAverage = computed(() => {
      const days = new Date().getDate()
      return (parseFloat(monthlyExpenses.value) / days).toFixed(2)
    })

    onMounted(() => {
      fetchData()
    })

    return {
      transactions,
      analysis,
      loading,
      analyzeWithAI,
      monthlyExpenses,
      monthlyIncome,
      transactionsCount,
      savingsRate,
      dailyAverage
    }
  }
}
</script>
