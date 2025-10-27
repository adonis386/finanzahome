import { GoogleGenerativeAI } from '@google/generative-ai'

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY

if (!API_KEY) {
  console.warn('⚠️ VITE_GEMINI_API_KEY no está configurada en el archivo .env')
}

const genAI = API_KEY ? new GoogleGenerativeAI(API_KEY) : null

// Modelo de Gemini
const model = genAI ? genAI.getGenerativeModel({ model: 'gemini-2.0-flash-exp' }) : null

/**
 * Analiza los gastos y genera recomendaciones financieras
 * @param {Array} transactions - Array de transacciones
 * @param {Array} budgets - Array de presupuestos
 * @returns {Object} - Análisis y recomendaciones
 */
export async function analyzeFinances(transactions, budgets) {
  if (!model) {
    return {
      analysis: 'La API de Gemini no está configurada. Agrega VITE_GEMINI_API_KEY en tu archivo .env',
      recommendations: []
    }
  }

  try {
    const prompt = `
Eres un asesor financiero inteligente. Analiza los siguientes datos y proporciona recomendaciones específicas.

DATOS FINANCIEROS:

Transacciones:
${JSON.stringify(transactions.slice(0, 20), null, 2)}

Presupuestos:
${JSON.stringify(budgets, null, 2)}

Resumen de gastos por categoría:
${calculateCategoryTotals(transactions)}

POR FAVOR PROPORCIONA:

1. **Análisis General**: Un resumen conciso (2-3 líneas) de la situación financiera actual
2. **Alertas**: Si hay algún gasto excesivo, presupuesto sobrepasado, o patrón preocupante
3. **Recomendaciones Específicas**: 3-5 recomendaciones accionables para mejorar las finanzas

Formato de respuesta (JSON):
{
  "analysis": "Tu análisis aquí",
  "alerts": ["Alerta 1", "Alerta 2"],
  "recommendations": ["Recomendación 1", "Recomendación 2", "Recomendación 3"]
}

IMPORTANTE: Responde SOLO con el JSON, sin texto adicional.
`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()
    
    console.log('Respuesta de Gemini:', text)
    
    // Extraer JSON de la respuesta
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      try {
        const parsed = JSON.parse(jsonMatch[0])
        return {
          analysis: parsed.analysis || 'No se pudo generar análisis',
          alerts: parsed.alerts || [],
          recommendations: parsed.recommendations || []
        }
      } catch (error) {
        console.error('Error parseando JSON:', error)
        return {
          analysis: text,
          alerts: [],
          recommendations: []
        }
      }
    }
    
    return {
      analysis: text,
      alerts: [],
      recommendations: []
    }
  } catch (error) {
    console.error('Error al analizar finanzas:', error)
    return {
      analysis: 'Error al generar análisis. Por favor intenta de nuevo.',
      alerts: [],
      recommendations: []
    }
  }
}

/**
 * Sugiere categorías para una transacción
 */
export async function suggestCategory(description, amount, existingCategories) {
  if (!model) {
    return null
  }

  try {
    const prompt = `
Basándote en la siguiente transacción, sugiere la categoría más apropiada.

Descripción: "${description}"
Monto: ${amount}

Categorías existentes: ${existingCategories.join(', ')}

Responde SOLO con el nombre de la categoría más apropiada (máximo 3 palabras).
`

    const result = await model.generateContent(prompt)
    const response = result.response
    
    return response.text().trim().replace(/['"]/g, '').trim()
  } catch (error) {
    console.error('Error al sugerir categoría:', error)
    return null
  }
}

/**
 * Genera un plan de ahorro personalizado
 */
export async function generateSavingsPlan(transactions, goals) {
  if (!model) {
    return null
  }

  try {
    const prompt = `
Genera un plan de ahorro personalizado basado en estos datos:

Ingresos mensuales estimados: ${calculateMonthlyIncome(transactions)}
Gastos mensuales promedio: ${calculateMonthlyExpenses(transactions)}
Metas: ${JSON.stringify(goals, null, 2)}

Crea un plan de ahorro realista con pasos específicos.

Formato JSON:
{
  "monthlySavings": 0,
  "steps": ["Paso 1", "Paso 2", "Paso 3"],
  "timeline": "Estimación de tiempo"
}
`

    const result = await model.generateContent(prompt)
    const response = result.response
    const text = response.text()
    
    const jsonMatch = text.match(/\{[\s\S]*\}/)
    if (jsonMatch) {
      try {
        return JSON.parse(jsonMatch[0])
      } catch (error) {
        console.error('Error parseando JSON del plan de ahorro:', error)
        return null
      }
    }
    
    return null
  } catch (error) {
    console.error('Error al generar plan de ahorro:', error)
    return null
  }
}

// Funciones auxiliares

function calculateCategoryTotals(transactions) {
  const totals = {}
  transactions.forEach(t => {
    if (t.type === 'expense') {
      totals[t.category] = (totals[t.category] || 0) + parseFloat(t.amount)
    }
  })
  return totals
}

function calculateMonthlyIncome(transactions) {
  const incomeTransactions = transactions.filter(t => t.type === 'income')
  return incomeTransactions.reduce((sum, t) => sum + parseFloat(t.amount), 0)
}

function calculateMonthlyExpenses(transactions) {
  const expenseTransactions = transactions.filter(t => t.type === 'expense')
  return expenseTransactions.reduce((sum, t) => sum + parseFloat(t.amount), 0)
}
