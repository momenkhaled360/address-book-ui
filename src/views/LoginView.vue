<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-100 p-6">
    <div class="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      <div class="mb-10 flex flex-col items-center">
        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50">
          <BookUser :size="40" class="text-blue-600" />
        </div>

        <h1 class="text-4xl font-bold text-slate-800">Welcome Back</h1>

        <p class="mt-3 text-slate-500">Sign in to your Address Book account</p>
      </div>

      <div class="space-y-6">
        <div
          v-if="errorMessage"
          class="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          <AlertCircle :size="18" class="shrink-0" />
          {{ errorMessage }}
        </div>

        <div>
          <label class="mb-2 block font-medium text-slate-700">Email</label>
          <div class="relative">
            <Mail :size="20" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              v-model="form.email"
              type="email"
              placeholder="Enter your Email"
              class="h-14 w-full rounded-2xl border border-slate-300 pl-12 pr-4 outline-none transition focus:border-blue-500"
            />
          </div>
        </div>

        <div>
          <label class="mb-2 block font-medium text-slate-700">Password</label>
          <div class="relative">
            <Lock :size="20" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              v-model="form.password"
              type="password"
              placeholder="Enter your Password"
              class="h-14 w-full rounded-2xl border border-slate-300 pl-12 pr-4 outline-none transition focus:border-blue-500"
            />
          </div>
        </div>

        <button
          @click="login"
          :disabled="loading"
          class="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 font-semibold text-white transition hover:bg-blue-700 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
        >
          <Loader2 v-if="loading" :size="20" class="animate-spin" />
          <LogIn v-else :size="20" />
          {{ loading ? 'Signing in...' : 'Login' }}
        </button>

        <p class="text-center text-slate-500">
          Don't have an account ؟
          <RouterLink to="/register" class="font-semibold text-blue-600 hover:text-blue-700">
            Register
          </RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BookUser, LogIn, Lock, Mail, AlertCircle, Loader2 } from 'lucide-vue-next'
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'
import AuthService from '@/services/auth.service'
import type { AxiosError } from 'axios'

const router = useRouter()

const form = reactive({
  email: '',
  password: '',
})

const errorMessage = ref('')
const loading = ref(false)

async function login() {
  errorMessage.value = ''

  if (!form.email.trim()) {
    errorMessage.value = 'Please enter your email'
    return
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailRegex.test(form.email)) {
    errorMessage.value = 'Please enter a valid email address'
    return
  }

  if (!form.password.trim()) {
    errorMessage.value = 'Please enter your password'
    return
  }

  loading.value = true

  try {
    const response = await AuthService.login(form)

    localStorage.setItem('token', response.token)

    router.push('/contacts')
  } catch (error) {
    const err = error as AxiosError<{ message: string }>

    if (err.response?.status === 401) {
      errorMessage.value = 'Invalid email or password'
    } else {
      errorMessage.value = err.response?.data?.message ?? 'Something went wrong. Please try again.'
    }
  } finally {
    loading.value = false
  }
}
</script>
