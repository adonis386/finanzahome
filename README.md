# 💰 Finanzas Familiares

Una aplicación moderna para gestionar las finanzas familiares con Vue 3, Vite y Supabase.

## 🚀 Características

- 📊 Dashboard con resumen de ingresos, gastos y balance
- 💵 Gestión de transacciones (ingresos y gastos)
- 📂 Categorización de transacciones
- 💰 Control de presupuesto
- 📈 Reportes y gráficos
- 🎨 Interfaz moderna con Tailwind CSS
- ☁️ Base de datos en Supabase

## 🛠️ Tecnologías

- **Vue 3** - Framework JavaScript progresivo
- **Vite** - Build tool rápido
- **Tailwind CSS** - Framework CSS utility-first
- **Supabase** - Backend como servicio (BaaS)
- **Pinia** - Gestión de estado
- **Vue Router** - Enrutador para Vue.js

## 📦 Instalación

1. Clona el repositorio o usa este proyecto
2. Instala las dependencias:

```bash
npm install
```

3. Configura las variables de entorno:

Crea un archivo `.env` en la raíz del proyecto con tus credenciales de Supabase:

```env
VITE_SUPABASE_URL=tu-url-de-supabase
VITE_SUPABASE_ANON_KEY=tu-anon-key-de-supabase
VITE_GEMINI_API_KEY=tu-api-key-de-gemini
```

## 🗄️ Configuración de Supabase

### 1. Crear una cuenta en Supabase

Visita [supabase.com](https://supabase.com) y crea una cuenta gratuita.

### 2. Crear un nuevo proyecto

Crea un nuevo proyecto en Supabase con nombre "finanzas-familiares" o el que prefieras.

### 3. Crear las tablas de la base de datos

Ve a SQL Editor en Supabase y ejecuta estos scripts:

**Primero, crea la tabla de transacciones** (ejecuta el contenido de `supabase-setup.sql`):
- Ejecuta el script `supabase-setup.sql` que se encuentra en la raíz del proyecto

**Luego, crea la tabla de presupuestos** (ejecuta el contenido de `supabase-budgets.sql`):
- Ejecuta el script `supabase-budgets.sql` que se encuentra en la raíz del proyecto

O puedes copiar y pegar directamente desde los archivos SQL incluidos en el proyecto.

### 4. Obtener las credenciales

1. Ve a Settings > API en tu proyecto de Supabase
2. Copia la URL del proyecto
3. Copia la Anon public key
4. Pega estas credenciales en tu archivo `.env`

## 🏃 Ejecutar el proyecto

### Modo desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Compilar para producción

```bash
npm run build
```

### Vista previa de producción

```bash
npm run preview
```

## 📱 Uso

### Agregar una transacción

1. Ve a la sección "Transacciones"
2. Haz clic en "+ Nueva Transacción"
3. Completa el formulario:
   - Selecciona el tipo (Ingreso o Gasto)
   - Ingresa la descripción
   - Asigna una categoría
   - Ingresa el monto
   - Selecciona la fecha
4. Haz clic en "Guardar"

### Ver el dashboard

El dashboard muestra:
- Total de ingresos
- Total de gastos
- Balance (ingresos - gastos)
- Presupuesto
- Últimas 5 transacciones

### Gestionar presupuestos

1. Ve a la sección "Presupuesto"
2. Haz clic en "+ Nuevo Presupuesto"
3. Completa el formulario:
   - Ingresa la categoría (ej: Alimentación, Transporte)
   - Ingresa el monto presupuestado
   - Selecciona el mes
4. Haz clic en "Guardar"

El sistema calculará automáticamente cuánto has gastado en esa categoría durante el mes y mostrará:
- Barra de progreso visual
- Porcentaje de uso del presupuesto
- Si estás por debajo o por encima del presupuesto

## 📝 Próximas características

- [ ] Autenticación de usuarios
- [ ] Múltiples cuentas bancarias
- [ ] Exportación de datos
- [ ] Gráficos de gastos por categoría
- [ ] Notificaciones de presupuesto
- [ ] Repetición de transacciones
- [ ] Aplicación móvil

## 🤝 Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT.

## 👤 Autor

Desarrollado con ❤️ para familias que quieren gestionar mejor sus finanzas.
