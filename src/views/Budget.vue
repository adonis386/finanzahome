<template>
  <div class="px-4 py-6 sm:px-0">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-bold text-gray-900">Presupuesto</h2>
      <button
        @click="showModal = true"
        class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
      >
        + Nuevo Presupuesto
      </button>
    </div>

    <!-- Modal para agregar/editar presupuesto -->
    <div v-if="showModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 class="text-xl font-semibold mb-4">{{ editingBudget ? 'Editar' : 'Nuevo' }} Presupuesto</h3>
        <form @submit.prevent="saveBudget">
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
            <input 
              v-model="form.category" 
              type="text" 
              required 
              placeholder="Ej: Alimentación, Transporte..."
              class="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Monto Presupuestado</label>
            <input 
              v-model.number="form.amount" 
              type="number" 
              step="0.01" 
              required 
              class="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Mes</label>
            <input 
              v-model="form.month" 
              type="month" 
              required 
              class="w-full border border-gray-300 rounded-lg px-3 py-2"
            >
          </div>
          <div class="flex gap-3">
            <button 
              type="button" 
              @click="closeModal" 
              class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300"
            >
              Cancelar
            </button>
            <button 
              type="submit" 
              class="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
            >
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Lista de presupuestos -->
    <div class="space-y-4">
      <div
        v-for="budget in budgets"
        :key="budget.id"
        class="bg-white rounded-lg shadow p-6"
      >
        <div class="flex justify-between items-start">
          <div class="flex-1">
            <h3 class="text-xl font-semibold text-gray-900">{{ budget.category }}</h3>
            <p class="text-sm text-gray-500 mt-1">{{ formatMonth(budget.month) }}</p>
            
            <!-- Barra de progreso -->
            <div class="mt-4">
              <div class="flex justify-between items-center mb-2">
                <span class="text-sm font-medium text-gray-700">Progreso</span>
                <span class="text-sm font-semibold" :class="getProgressColor(budget)">
                  {{ Math.round((budget.spent / budget.amount) * 100) }}%
                </span>
              </div>
              <div class="w-full bg-gray-200 rounded-full h-2.5">
                <div 
                  class="h-2.5 rounded-full transition-all"
                  :class="getProgressBarColor(budget)"
                  :style="{ width: getProgressPercentage(budget) + '%' }"
                ></div>
              </div>
              <div class="flex justify-between mt-2 text-sm">
                <span class="text-gray-600">
                  Gastado: <span class="font-semibold" :class="budget.spent > budget.amount ? 'text-red-600' : 'text-gray-900'">
                    ${{ budget.spent.toFixed(2) }}
                  </span>
                </span>
                <span class="text-gray-600">
                  Presupuestado: <span class="font-semibold">${{ budget.amount.toFixed(2) }}</span>
                </span>
              </div>
              
              <!-- Diferencia -->
              <div class="mt-3 p-3 rounded-lg" :class="budget.spent > budget.amount ? 'bg-red-50' : 'bg-green-50'">
                <p class="text-sm font-medium" :class="budget.spent > budget.amount ? 'text-red-700' : 'text-green-700'">
                  {{ budget.spent > budget.amount ? 'Excedido por' : 'Disponible' }}: 
                  <span class="font-bold">
                    ${{ Math.abs(budget.amount - budget.spent).toFixed(2) }}
                  </span>
                </p>
              </div>
            </div>
          </div>
          
          <div class="ml-4 flex gap-2">
            <button 
              @click="editBudget(budget)"
              class="text-indigo-600 hover:text-indigo-900 px-3 py-1 text-sm"
            >
              Editar
            </button>
            <button 
              @click="deleteBudget(budget.id)"
              class="text-red-600 hover:text-red-900 px-3 py-1 text-sm"
            >
              Eliminar
            </button>
          </div>
        </div>
      </div>
      
      <div v-if="budgets.length === 0" class="bg-white rounded-lg shadow p-12 text-center">
        <svg class="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"></path>
        </svg>
        <h3 class="mt-2 text-sm font-medium text-gray-900">No hay presupuestos</h3>
        <p class="mt-1 text-sm text-gray-500">Comienza creando tu primer presupuesto.</p>
      </div>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'

export default {
  name: 'Budget',
  setup() {
    const budgets = ref([])
    const showModal = ref(false)
    const editingBudget = ref(null)
    const form = ref({
      category: '',
      amount: 0,
      month: new Date().toISOString().slice(0, 7)
    })

    const fetchBudgets = async () => {
      try {
        // Obtener todos los gastos
        const { data: expenses, error: expensesError } = await supabase
          .from('transactions')
          .select('*')
          .eq('type', 'expense')

        if (expensesError) throw expensesError

        // Obtener presupuestos
        const { data: budgetData, error: budgetsError } = await supabase
          .from('budgets')
          .select('*')
          .order('month', { ascending: false })

        if (budgetsError) throw budgetsError

        // Calcular gastos por categoría y mes
        if (budgetData && expenses) {
          budgets.value = budgetData.map(budget => {
            const monthExpenses = expenses.filter(expense => {
              const expenseMonth = new Date(expense.date).toISOString().slice(0, 7)
              return expense.category === budget.category && expenseMonth === budget.month
            })

            const spent = monthExpenses.reduce((sum, expense) => sum + parseFloat(expense.amount), 0)

            return {
              ...budget,
              spent
            }
          })
        }
      } catch (error) {
        console.error('Error fetching budgets:', error)
        // Si la tabla no existe, solo mostrar mensaje en consola
        if (error.message?.includes('relation "budgets" does not exist')) {
          console.warn('La tabla budgets no existe. Crea la tabla en Supabase ejecutando el script SQL.')
        }
      }
    }

    const saveBudget = async () => {
      try {
        if (editingBudget.value) {
          // Editar
          const { error } = await supabase
            .from('budgets')
            .update(form.value)
            .eq('id', editingBudget.value.id)

          if (error) throw error
        } else {
          // Crear
          const { error } = await supabase
            .from('budgets')
            .insert([form.value])

          if (error) throw error
        }

        closeModal()
        fetchBudgets()
      } catch (error) {
        console.error('Error saving budget:', error)
        alert('Error al guardar presupuesto: ' + error.message)
      }
    }

    const editBudget = (budget) => {
      editingBudget.value = budget
      form.value = { ...budget }
      showModal.value = true
    }

    const deleteBudget = async (id) => {
      if (!confirm('¿Estás seguro de eliminar este presupuesto?')) return

      try {
        const { error } = await supabase
          .from('budgets')
          .delete()
          .eq('id', id)

        if (error) throw error
        fetchBudgets()
      } catch (error) {
        console.error('Error deleting budget:', error)
        alert('Error al eliminar presupuesto')
      }
    }

    const closeModal = () => {
      showModal.value = false
      editingBudget.value = null
      form.value = {
        category: '',
        amount: 0,
        month: new Date().toISOString().slice(0, 7)
      }
    }

    const formatMonth = (monthString) => {
      const date = new Date(monthString + '-01')
      return date.toLocaleDateString('es-ES', { month: 'long', year: 'numeric' })
    }

    const getProgressPercentage = (budget) => {
      const percentage = (budget.spent / budget.amount) * 100
      return Math.min(percentage, 100)
    }

    const getProgressColor = (budget) => {
      if (budget.spent > budget.amount) return 'text-red-600'
      if (budget.spent > budget.amount * 0.9) return 'text-orange-600'
      return 'text-green-600'
    }

    const getProgressBarColor = (budget) => {
      if (budget.spent > budget.amount) return 'bg-red-600'
      if (budget.spent > budget.amount * 0.9) return 'bg-orange-600'
      return 'bg-green-600'
    }

    onMounted(() => {
      fetchBudgets()
    })

    return {
      budgets,
      showModal,
      editingBudget,
      form,
      saveBudget,
      editBudget,
      deleteBudget,
      closeModal,
      formatMonth,
      getProgressPercentage,
      getProgressColor,
      getProgressBarColor
    }
  }
}
</script>
