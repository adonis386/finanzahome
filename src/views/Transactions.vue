<template>
  <div class="px-4 py-6 sm:px-0">
    <div class="flex justify-between items-center mb-6">
      <h2 class="text-3xl font-bold text-gray-900">Transacciones</h2>
      <button
        @click="showModal = true"
        class="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700"
      >
        + Nueva Transacción
      </button>
    </div>

    <!-- Modal -->
    <div v-if="showModal" class="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-50">
      <div class="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 class="text-xl font-semibold mb-4">Nueva Transacción</h3>
        <form @submit.prevent="addTransaction">
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Tipo</label>
            <select v-model="form.type" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
              <option value="">Selecciona</option>
              <option value="income">Ingreso</option>
              <option value="expense">Gasto</option>
            </select>
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Descripción</label>
            <input v-model="form.description" type="text" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Categoría</label>
            <input v-model="form.category" type="text" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Monto</label>
            <input v-model.number="form.amount" type="number" step="0.01" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
          </div>
          <div class="mb-4">
            <label class="block text-sm font-medium text-gray-700 mb-2">Fecha</label>
            <input v-model="form.date" type="date" required class="w-full border border-gray-300 rounded-lg px-3 py-2">
          </div>
          <div class="flex gap-3">
            <button type="button" @click="showModal = false" class="flex-1 bg-gray-200 text-gray-800 px-4 py-2 rounded-lg hover:bg-gray-300">
              Cancelar
            </button>
            <button type="submit" class="flex-1 bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700">
              Guardar
            </button>
          </div>
        </form>
      </div>
    </div>

    <!-- Transactions List -->
    <div class="bg-white rounded-lg shadow overflow-hidden">
      <table class="min-w-full divide-y divide-gray-200">
        <thead class="bg-gray-50">
          <tr>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Descripción</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Categoría</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Tipo</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Monto</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha</th>
            <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
          </tr>
        </thead>
        <tbody class="bg-white divide-y divide-gray-200">
          <tr v-for="transaction in transactions" :key="transaction.id" class="hover:bg-gray-50">
            <td class="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{{ transaction.description }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ transaction.category }}</td>
            <td class="px-6 py-4 whitespace-nowrap">
              <span :class="transaction.type === 'income' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'" class="px-2 py-1 rounded-full text-xs font-semibold">
                {{ transaction.type === 'income' ? 'Ingreso' : 'Gasto' }}
              </span>
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm" :class="transaction.type === 'income' ? 'text-green-600' : 'text-red-600'">
              {{ transaction.type === 'income' ? '+' : '-' }}${{ transaction.amount }}
            </td>
            <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ formatDate(transaction.date) }}</td>
            <td class="px-6 py-4 whitespace-nowrap text-sm">
              <button @click="deleteTransaction(transaction.id)" class="text-red-600 hover:text-red-900">Eliminar</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script>
import { ref, onMounted } from 'vue'
import { supabase } from '../lib/supabase'

export default {
  name: 'Transactions',
  setup() {
    const transactions = ref([])
    const showModal = ref(false)
    const form = ref({
      type: '',
      description: '',
      category: '',
      amount: 0,
      date: new Date().toISOString().split('T')[0]
    })

    const fetchTransactions = async () => {
      try {
        const { data, error } = await supabase
          .from('transactions')
          .select('*')
          .order('date', { ascending: false })

        if (error) throw error
        transactions.value = data || []
      } catch (error) {
        console.error('Error fetching transactions:', error)
      }
    }

    const addTransaction = async () => {
      try {
        const { error } = await supabase
          .from('transactions')
          .insert([form.value])

        if (error) throw error

        showModal.value = false
        form.value = {
          type: '',
          description: '',
          category: '',
          amount: 0,
          date: new Date().toISOString().split('T')[0]
        }
        fetchTransactions()
      } catch (error) {
        console.error('Error adding transaction:', error)
        alert('Error al agregar transacción')
      }
    }

    const deleteTransaction = async (id) => {
      if (!confirm('¿Estás seguro de eliminar esta transacción?')) return

      try {
        const { error } = await supabase
          .from('transactions')
          .delete()
          .eq('id', id)

        if (error) throw error
        fetchTransactions()
      } catch (error) {
        console.error('Error deleting transaction:', error)
        alert('Error al eliminar transacción')
      }
    }

    const formatDate = (dateString) => {
      const date = new Date(dateString)
      return date.toLocaleDateString('es-ES')
    }

    onMounted(() => {
      fetchTransactions()
    })

    return {
      transactions,
      showModal,
      form,
      addTransaction,
      deleteTransaction,
      formatDate
    }
  }
}
</script>
