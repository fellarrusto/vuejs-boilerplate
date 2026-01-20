<script setup>
import { useLayout } from '@/layout/composables/layout'
import LoginService from '@/services/LoginService'
import { useUserStore } from '@/stores/user'
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const { toggleMenu, toggleDarkMode, isDarkTheme } = useLayout()
const userStore = useUserStore()
const router = useRouter()

const dropdownVisible = ref(false)

const handleLogout = () => {
  LoginService.logout()
  router.push('/auth/login')
}
</script>

<template>
  <div class="layout-topbar">
    <div class="layout-topbar-logo-container">
      <button class="layout-menu-button layout-topbar-action" @click="toggleMenu">
        <i class="pi pi-bars"></i>
      </button>
      <router-link to="/" class="layout-topbar-logo">
        <!-- <img src="@/assets/logo/logo.svg" viewBox="0 0 30 30" class="mb-0 w-8 shrink-0"/> --><span>Boilerplate-fe</span>
      </router-link>
    </div>



    <div class="layout-topbar-actions">
      <div class="layout-config-menu">
        <button type="button" class="layout-topbar-action" @click="toggleDarkMode">
          <i :class="['pi', { 'pi-moon': isDarkTheme, 'pi-sun': !isDarkTheme }]"></i>
        </button>
      </div>
      <!-- Icona utente con dropdown -->
      <div class="relative">
        <button class="layout-topbar-action" @click="dropdownVisible = !dropdownVisible">
          <i class="pi pi-user"></i>
        </button>

        <div v-if="dropdownVisible"
          class="absolute right-0 mt-2 w-48 bg-white dark:bg-surface-800 border rounded shadow-md z-50">
          <div class="px-4 py-2 text-sm text-gray-800 dark:text-white border-b">
            {{ userStore.user?.fullname || 'Utente' }}
          </div>
          <button class="w-full text-left px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-surface-700"
            @click="handleLogout">
            Logout
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.layout-topbar-action {
  position: relative;
}
</style>
