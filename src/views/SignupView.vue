<template>
  <div class="container mt-5">
    <div class="row justify-content-center">
      <div class="col-md-5">
        <div class="card shadow">
          <div class="card-body">
            <h2 class="card-title text-center mb-4">Sign Up</h2>
            <form @submit.prevent="handleSubmit">
              <div class="mb-3">
                <label for="firstName" class="form-label">First Name</label>
                <input type="text" class="form-control" v-model="firstName" required />
              </div>
              <div class="mb-3">
                <label for="lastName" class="form-label">Last Name</label>
                <input type="text" class="form-control" v-model="lastName" required />
              </div>
              <div class="mb-3">
                <label for="email" class="form-label">Email address</label>
                <input type="email" class="form-control" v-model="email" required />
              </div>
              <div class="mb-3">
                <label for="password" class="form-label">Password</label>
                <input type="password" class="form-control" v-model="password" required />
              </div>
              <div v-if="error" class="alert alert-danger">{{ error }}</div>
              <div class="d-grid">
                <button class="btn btn-success" type="submit">Sign Up</button>
              </div>
            </form>
            <div class="mt-3 text-center">
              <span>Already have an account? <RouterLink to="/login">Login</RouterLink></span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '../store/auth'
import { useRouter } from 'vue-router'

const firstName = ref('')
const lastName = ref('')
const email = ref('')
const password = ref('')
const error = ref('')
const auth = useAuthStore()
const router = useRouter()

async function handleSubmit() {
  error.value = ''
  try {
    await auth.signup({ firstName: firstName.value, lastName: lastName.value, email: email.value, password: password.value })
    router.push('/services')
  } catch {
    error.value = 'Signup failed. Please try again.'
  }
}
</script>