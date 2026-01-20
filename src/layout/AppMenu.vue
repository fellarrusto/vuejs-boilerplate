<script setup>
import { rawMenuModel } from '@/router/menu';
import { useUserStore } from '@/stores/user';
import { computed } from 'vue';

import AppMenuItem from './AppMenuItem.vue';


const userStore = useUserStore()
const userRole = computed(() => userStore.user?.role)


const model = computed(() => {
  return rawMenuModel
    .map(section => {
      const filteredItems = section.items?.filter(item => {
        return !item.roles || item.roles.includes(userRole.value)
      })
      return { ...section, items: filteredItems }
    })
    .filter(section => section.items?.length)
})


</script>

<template>
  <ul class="layout-menu">
    <template v-for="(item, i) in model" :key="i">
      <app-menu-item v-if="!item.separator" :item="item" :index="i" />
      <li v-if="item.separator" class="menu-separator"></li>
    </template>
  </ul>
</template>

<style lang="scss" scoped></style>
