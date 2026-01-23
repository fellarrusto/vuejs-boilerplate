Here is the translation of your README into English. I've kept the technical terms and structure intact as requested.

---

# Vue.js Dashboard Boilerplate - AI Development Guidelines

This document provides all the necessary guidelines to develop within this Vue.js boilerplate with the assistance of an AI agent.

## Tech Stack

* **Framework**: Vue 3.4+ (Composition API with `<script setup>`)
* **Build Tool**: Vite
* **UI Library**: PrimeVue 4.3+
* **Styling**: Tailwind CSS + PrimeVue Aura Theme
* **State Management**: Pinia
* **Router**: Vue Router 4
* **HTTP Client**: Axios
* **Icons**: PrimeIcons

---

## Project Structure

```
src/
├── components/           # Global reusable components
│   └── dashboard/        # Dashboard-specific widgets
├── layout/               # Application layout
│   ├── AppLayout.vue     # Main layout (wrapper)
│   ├── AppTopbar.vue     # Header/Topbar
│   ├── AppSidebar.vue    # Sidebar
│   ├── AppMenu.vue       # Menu container
│   ├── AppMenuItem.vue   # Single menu item
│   └── AppFooter.vue     # Footer
├── plugins/
│   └── axios.js          # Axios configuration with interceptors
├── router/
│   ├── index.js          # Route configuration + auth guard
│   └── menu.js           # Navigation menu definition
├── services/             # API services
│   ├── UserService.js    # User service (REFERENCE)
│   ├── LoginService.js   # Authentication
│   └── _*.js             # Demo services (_ prefix)
├── stores/               # Pinia stores
│   ├── user.js           # Current user store
│   └── map.js            # Map data store
└── views/
    ├── pages/            # Application pages
    │   ├── dashboard/    # Main dashboard
    │   ├── auth/         # Auth pages
    │   └── [feature]/    # New features (self-contained)
    └── uikit/            # UI components documentation

```

---

## How to Add a New Page

### Convention: Self-Contained Pages

Every new feature/page must be **self-contained** in its own folder under `src/views/pages/`.

### Feature Folder Structure

```
src/views/pages/[feature-name]/
├── [FeatureName].vue          # Main page component
├── components/                # Specific sub-components (if needed)
│   ├── [WidgetName].vue
│   └── [FormName].vue
└── composables/               # Reusable logic (optional)
    └── use[FeatureName].js

```

### Example: Creating a "Budget" Page

**1. Create the structure:**

```
src/views/pages/budget/
├── Budget.vue
└── components/
    ├── BudgetTable.vue
    ├── BudgetForm.vue
    └── BudgetChart.vue

```

**2. Basic template for `Budget.vue`:**

```vue
<script setup>
import { ref, onMounted } from 'vue'
import { useToast } from 'primevue/usetoast'
import BudgetService from '@/services/BudgetService'

// Local sub-components
import BudgetTable from './components/BudgetTable.vue'
import BudgetForm from './components/BudgetForm.vue'

const toast = useToast()
const items = ref([])
const loading = ref(false)
const dialogVisible = ref(false)
const selectedItem = ref(null)

onMounted(async () => {
  await loadData()
})

async function loadData() {
  loading.value = true
  try {
    items.value = await BudgetService.list()
  } catch (error) {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Loading failed', life: 3000 })
  } finally {
    loading.value = false
  }
}

function openNew() {
  selectedItem.value = {}
  dialogVisible.value = true
}

function editItem(item) {
  selectedItem.value = { ...item }
  dialogVisible.value = true
}

async function saveItem(item) {
  try {
    if (item.id) {
      await BudgetService.update(item.id, item)
      toast.add({ severity: 'success', summary: 'Success', detail: 'Updated', life: 3000 })
    } else {
      await BudgetService.create(item)
      toast.add({ severity: 'success', summary: 'Success', detail: 'Created', life: 3000 })
    }
    dialogVisible.value = false
    await loadData()
  } catch (error) {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Operation failed', life: 3000 })
  }
}

async function deleteItem(item) {
  try {
    await BudgetService.delete(item.id)
    toast.add({ severity: 'success', summary: 'Success', detail: 'Deleted', life: 3000 })
    await loadData()
  } catch (error) {
    toast.add({ severity: 'error', summary: 'Error', detail: 'Deletion failed', life: 3000 })
  }
}
</script>

<template>
  <div class="card">
    <div class="font-semibold text-xl mb-4">Budget Management</div>

    <Toolbar class="mb-4">
      <template #start>
        <Button label="New" icon="pi pi-plus" severity="secondary" @click="openNew" />
      </template>
    </Toolbar>

    <BudgetTable
      :items="items"
      :loading="loading"
      @edit="editItem"
      @delete="deleteItem"
    />

    <BudgetForm
      v-model:visible="dialogVisible"
      :item="selectedItem"
      @save="saveItem"
    />
  </div>
</template>

```

**3. Add the route in `src/router/index.js`:**

```javascript
// Inside AppLayout children
{
    path: '/pages/budget',
    name: 'budget',
    component: () => import('@/views/pages/budget/Budget.vue'),
    meta: { roles: ['admin', 'user'] } // Optional: role restriction
}

```

**4. Add to the menu in `src/router/menu.js`:**

```javascript
{
    label: 'Budget',
    icon: 'pi pi-fw pi-wallet',
    to: '/pages/budget',
    roles: ['admin', 'user'] // Optional: role-based visibility
}

```

---

## Navigation and Menu

### Reference Files

* **Menu definition**: `src/router/menu.js`
* **Routes**: `src/router/index.js`

### Menu Item Structure

```javascript
{
    label: 'Display Name',           // Text in the menu
    icon: 'pi pi-fw pi-icon-name',   // PrimeIcons icon
    to: '/page/path',                // Route path
    roles: ['admin'],                // Optional: authorized roles
    items: [...]                     // Optional: submenu
}

```

### Adding a Menu Entry

**1. Open `src/router/menu.js**`

**2. Add item in the appropriate section:**

```javascript
export const rawMenuModel = [
    {
        label: 'Main',
        items: [
            { label: 'Home', icon: 'pi pi-fw pi-home', to: '/' },
            // ADD NEW MAIN ENTRIES HERE
            { label: 'Budget', icon: 'pi pi-fw pi-wallet', to: '/pages/budget' },
        ],
    },
    // ...other sections
]

```

**3. Add corresponding route in `src/router/index.js`:**

```javascript
{
    path: '/pages/budget',
    name: 'budget',
    component: () => import('@/views/pages/budget/Budget.vue')
}

```

### Available Icons

Use PrimeIcons: [https://primevue.org/icons](https://primevue.org/icons)

Format: `pi pi-fw pi-[icon-name]`

Common icons:

* `pi-home` - Home
* `pi-users` - Users
* `pi-cog` - Settings
* `pi-chart-bar` - Charts
* `pi-wallet` - Wallet/Budget
* `pi-calendar` - Calendar
* `pi-file` - File
* `pi-folder` - Folder
* `pi-envelope` - Email
* `pi-bell` - Notifications

---

## Route Protection

### How it Works

The system uses a **beforeEach guard** in `src/router/index.js`:

1. Checks for token presence in `localStorage`
2. If missing, redirects to `/auth/login`
3. If present, retrieves/validates user
4. Checks roles if defined in `meta.roles`

### Public Routes (no authentication)

```javascript
const publicPaths = ['/auth/login', '/auth/access', '/auth/error', '/landing']

```

### Role-Protected Routes

```javascript
{
    path: '/admin/users',
    name: 'admin-users',
    component: () => import('@/views/pages/admin/Users.vue'),
    meta: { roles: ['admin'] }  // Only admin can access
}

```

### Adding a Public Route

Add the path to the `publicPaths` array in `src/router/index.js`:

```javascript
const publicPaths = ['/auth/login', '/auth/access', '/auth/error', '/landing', '/new-public-path']

```

---

## Standard Services

### Reference File

**Model to follow**: `src/services/UserService.js`

### Standard Service Structure

```javascript
import api from '@/plugins/axios'

const NameService = {
  // List all elements
  async list(params = {}) {
    const response = await api.get('/endpoint/', { params })
    return response.data
  },

  // Get single element
  async get(id) {
    const response = await api.get(`/endpoint/${id}`)
    return response.data
  },

  // Create new element
  async create(payload) {
    const response = await api.post('/endpoint/', payload)
    return response.data
  },

  // Update existing element
  async update(id, payload) {
    const response = await api.put(`/endpoint/${id}`, payload)
    return response.data
  },

  // Delete element
  async delete(id) {
    const response = await api.delete(`/endpoint/${id}`)
    return response.data
  }
}

export default NameService

```

### Conventions

* **File naming**: `[Entity]Service.js` (PascalCase)
* **CRUD methods**: `list`, `get`, `create`, `update`, `delete`
* **Axios import**: always from `@/plugins/axios`
* **Return**: always `response.data`
* **Async/await**: mandatory
* **Export**: `export default`

### Full Example: BudgetService

```javascript
// src/services/BudgetService.js
import api from '@/plugins/axios'

const BudgetService = {
  async list(filters = {}) {
    const response = await api.get('/budgets/', { params: filters })
    return response.data
  },

  async get(budgetId) {
    const response = await api.get(`/budgets/${budgetId}`)
    return response.data
  },

  async create(payload) {
    const response = await api.post('/budgets/', payload)
    return response.data
  },

  async update(budgetId, payload) {
    const response = await api.put(`/budgets/${budgetId}`, payload)
    return response.data
  },

  async delete(budgetId) {
    const response = await api.delete(`/budgets/${budgetId}`)
    return response.data
  },

  // Custom methods if needed
  async getSummary(year) {
    const response = await api.get(`/budgets/summary/${year}`)
    return response.data
  }
}

export default BudgetService

```

---

## Authentication System

### Mock Mode (Development)

Enabled by default to develop without a backend.

**Configuration** in `.env`:

```
VITE_MOCK_AUTH=true

```

**Mock Credentials**:
| Username | Password | Role  |
|----------|----------|-------|
| admin    | admin    | admin |
| user     | user     | user  |
| com      | com      | com   |

### Real API Mode

**Configuration** in `.env`:

```
VITE_MOCK_AUTH=false

```

**Endpoint**: `POST /api/v1/auth/login`

**Request Format** (OAuth2 password grant):

```
grant_type=password&username={user}&password={pass}&scope=

```

**Expected Response**:

```json
{ "access_token": "jwt-token-here" }

```

### Authentication Flow

1. **Login** (`LoginService.login`)
* Sends credentials
* Saves token in `localStorage`
* Retrieves user data
* Saves user in Pinia store


2. **Protected Navigation** (Router guard)
* Checks token
* Validates/retrieves user
* Verifies roles


3. **Logout** (`LoginService.logout`)
* Removes token
* Clears user store



### Token Management

* **Storage**: `localStorage.setItem('token', token)`
* **HTTP Header**: `Authorization: Bearer {token}`
* **Automatic 401**: Axios interceptor removes token and redirects to login

---

## UI Kit References

To get inspired and understand how to use PrimeVue components, consult these files:

### Form Components

* **Various Inputs**: `src/views/uikit/InputDoc.vue`
* InputText, Password, Textarea
* AutoComplete, Select, MultiSelect
* DatePicker, ColorPicker, Slider
* Checkbox, RadioButton, ToggleSwitch


* **Form Layout**: `src/views/uikit/FormLayout.vue`
* Vertical, horizontal, grid forms



### Data Components

* **Tables**: `src/views/uikit/TableDoc.vue`
* DataTable with sorting, filtering, pagination


* **Full CRUD**: `src/views/pages/Crud.vue` **[IMPORTANT]**
* Full Create/Read/Update/Delete example
* Dialog, confirmations, toast notifications



### UI Components

* **Buttons**: `src/views/uikit/ButtonDoc.vue`
* **Panel/Card**: `src/views/uikit/PanelsDoc.vue`
* **Dialog/Modal**: `src/views/uikit/OverlayDoc.vue`
* **Messages/Toast**: `src/views/uikit/MessagesDoc.vue`
* **Charts**: `src/views/uikit/ChartDoc.vue`

### Dashboard Widgets

* `src/components/dashboard/StatsWidget.vue`
* `src/components/dashboard/RevenueStreamWidget.vue`
* `src/components/dashboard/RecentSalesWidget.vue`

---

## Patterns and Conventions

### Composition API

Always use `<script setup>`:

```vue
<script setup>
import { ref, computed, onMounted } from 'vue'

const data = ref([])
const loading = ref(false)

onMounted(() => {
  // initialization
})
</script>

```

### Toast Notifications

```javascript
import { useToast } from 'primevue/usetoast'

const toast = useToast()

// Success
toast.add({ severity: 'success', summary: 'Success', detail: 'Operation completed', life: 3000 })

// Error
toast.add({ severity: 'error', summary: 'Error', detail: 'Operation failed', life: 3000 })

// Warning
toast.add({ severity: 'warn', summary: 'Warning', detail: 'Message', life: 3000 })

// Info
toast.add({ severity: 'info', summary: 'Info', detail: 'Message', life: 3000 })

```

### Dialog Pattern

```vue
<script setup>
const dialogVisible = ref(false)
const selectedItem = ref(null)

function openDialog(item = null) {
  selectedItem.value = item ? { ...item } : {}
  dialogVisible.value = true
}

function closeDialog() {
  dialogVisible.value = false
  selectedItem.value = null
}
</script>

<template>
  <Dialog v-model:visible="dialogVisible" header="Title" :modal="true" :style="{ width: '450px' }">
    <template #footer>
      <Button label="Cancel" icon="pi pi-times" text @click="closeDialog" />
      <Button label="Save" icon="pi pi-check" @click="save" />
    </template>
  </Dialog>
</template>

```

### Delete Confirmation

```vue
<Dialog v-model:visible="deleteDialog" header="Confirm" :modal="true" :style="{ width: '450px' }">
  <div class="flex items-center gap-4">
    <i class="pi pi-exclamation-triangle !text-3xl" />
    <span>Are you sure you want to delete <b>{{ item.name }}</b>?</span>
  </div>
  <template #footer>
    <Button label="No" icon="pi pi-times" text @click="deleteDialog = false" />
    <Button label="Yes" icon="pi pi-check" severity="danger" @click="confirmDelete" />
  </template>
</Dialog>

```

### DataTable with Filters

```vue
<script setup>
import { FilterMatchMode } from '@primevue/core/api'

const filters = ref({
  global: { value: null, matchMode: FilterMatchMode.CONTAINS }
})
</script>

<template>
  <DataTable :value="items" :filters="filters" :paginator="true" :rows="10">
    <template #header>
      <div class="flex justify-between items-center">
        <h4>Title</h4>
        <IconField>
          <InputIcon class="pi pi-search" />
          <InputText v-model="filters['global'].value" placeholder="Search..." />
        </IconField>
      </div>
    </template>
    <Column field="name" header="Name" sortable />
    </DataTable>
</template>

```

---

## Pinia Store

### User Store

```javascript
import { useUserStore } from '@/stores/user'

const userStore = useUserStore()

// Read user
console.log(userStore.user)

// Set user
userStore.setUser({ id: 1, username: 'admin', role: 'admin' })

// Clear user (logout)
userStore.clearUser()

```

### Creating a New Store

```javascript
// src/stores/budget.js
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useBudgetStore = defineStore('budget', () => {
  const items = ref([])
  const loading = ref(false)

  const total = computed(() =>
    items.value.reduce((sum, item) => sum + item.amount, 0)
  )

  function setItems(data) {
    items.value = data
  }

  function addItem(item) {
    items.value.push(item)
  }

  function removeItem(id) {
    items.value = items.value.filter(i => i.id !== id)
  }

  return { items, loading, total, setItems, addItem, removeItem }
})

```

---

## Common CSS Classes

### Layout

```html
<div class="card">...</div>

<div class="flex flex-col gap-4">...</div>
<div class="flex flex-row items-center justify-between">...</div>

<div class="grid grid-cols-12 gap-4">
  <div class="col-span-6">...</div>
  <div class="col-span-6">...</div>
</div>

<div class="mb-4 mt-2 p-4">...</div>

```

### Text

```html
<div class="font-semibold text-xl mb-4">Title</div>
<span class="text-red-500">Error</span>
<span class="text-muted-color">Secondary text</span>

```

---

## New Feature Checklist

When creating a new feature, make sure to:

* [ ] Create folder in `src/views/pages/[feature]/`
* [ ] Create main component `[Feature].vue`
* [ ] Create sub-components in `components/` if necessary
* [ ] Create service in `src/services/[Feature]Service.js`
* [ ] Add route in `src/router/index.js`
* [ ] Add menu entry in `src/router/menu.js`
* [ ] Configure role protection if necessary
* [ ] Use toast for user feedback
* [ ] Handle loading/error states

---

## Useful Commands

```bash
# Start dev server
npm run dev

# Production build
npm run build

# Preview build
npm run preview

```

---

## Notes for AI Agent

1. **Always follow the self-contained structure** for new pages
2. **Use UserService.js as a reference** for new services
3. **Consult Crud.vue** for complete CRUD patterns
4. **Use PrimeVue components** - they are auto-imported
5. **Tailwind CSS** for utility classes
6. **Composition API** with `<script setup>` always
7. **Toast notifications** for user feedback
8. **Dialog** for modal forms
9. **DataTable** for lists with sorting/filtering
10. **Protect routes** with meta.roles if necessary