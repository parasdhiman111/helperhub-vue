<template>
    <nav class="navbar navbar-expand-lg navbar-dark bg-primary">
      <div class="container">
        <RouterLink class="navbar-brand" to="/">HelperHub</RouterLink>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="navbarNav">
          <ul class="navbar-nav ms-auto">
            <template v-if="auth.isLoggedIn">
              <li class="nav-item">
                <RouterLink to="/services" class="nav-link">Services</RouterLink>
              </li>
              <li class="nav-item">
                <button class="btn btn-link nav-link" @click="logout">Logout</button>
              </li>
            </template>
            <template v-else>
              <li class="nav-item">
                <RouterLink to="/login" class="nav-link">Login</RouterLink>
              </li>
              <li class="nav-item">
                <RouterLink to="/signup" class="nav-link">Sign Up</RouterLink>
              </li>
            </template>
          </ul>
        </div>
      </div>
    </nav>
  </template>
  
  <script setup lang="ts">
  import { useAuthStore } from '../store/auth'
  import { useRouter } from 'vue-router'
  
  const auth = useAuthStore()
  const router = useRouter()
  
  function logout() {
    auth.logout()
    router.push('/')
  }
  </script>