// stores/map.js
import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useMapStore = defineStore('map', () => {
  const featuresData = ref([])
  
  function save(data) {
    featuresData.value = data
  }
  
  function clear() {
    featuresData.value = []
  }
  
  return { featuresData, save, clear }
})