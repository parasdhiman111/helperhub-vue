<template>
  <div class="container py-4">
    <div class="row">
      <div class="col">
        <h2 class="mb-4">Available Services</h2>
        <div class="list-group">
          <div v-for="service in services" :key="service.id" class="list-group-item list-group-item-action d-flex justify-content-between align-items-center">
            <div>
              <h5 class="mb-1">{{ service.name }}</h5>
              <p class="mb-1">{{ service.description }}</p>
            </div>
          </div>
          <div v-if="services.length === 0" class="alert alert-warning">No services available.</div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref, onMounted } from 'vue'
import api from '../api/axios'
import { useAuthStore } from '../store/auth'

const services = ref<any[]>([])
const auth = useAuthStore()

onMounted(async () => {
  if (auth.accessToken) {
    const res = await api.get('/services', {
      headers: { Authorization: `Bearer ${auth.accessToken}` }
    })
    services.value = res.data
  }
})
</script>