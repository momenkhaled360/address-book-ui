<template>
  <div class="flex min-h-screen items-center justify-center bg-slate-100 p-6">
    <div class="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
      <div class="mb-6 flex flex-col items-center">
        <div class="mb-5 flex h-20 w-20 items-center justify-center rounded-3xl bg-blue-50">
          <UserPlus :size="40" class="text-blue-600" />
        </div>

        <h1 class="text-4xl font-bold text-slate-800">Create Account</h1>

        <p class="mt-3 text-slate-500">Join your Address Book today</p>
      </div>

      <div class="space-y-4">
        <!-- Error Message -->
        <div
          v-if="errorMessage"
          class="flex items-center gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600"
        >
          <AlertCircle :size="18" class="shrink-0" />
          {{ errorMessage }}
        </div>

        <!-- Full Name -->
        <div>
          <label class="mb-2 block font-medium text-slate-700"> Full Name </label>

          <div class="relative">
            <User :size="20" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              v-model="form.fullName"
              type="text"
              placeholder="Enter your full name"
              class="h-14 w-full rounded-2xl border border-slate-300 pl-12 pr-4 outline-none transition focus:border-blue-500"
            />
          </div>
        </div>

        <!-- Email -->
        <div>
          <label class="mb-2 block font-medium text-slate-700"> Email </label>

          <div class="relative">
            <Mail :size="20" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              v-model="form.email"
              type="email"
              placeholder="Enter your email"
              class="h-14 w-full rounded-2xl border border-slate-300 pl-12 pr-4 outline-none transition focus:border-blue-500"
            />
          </div>
        </div>

        <!-- Password -->
        <div>
          <label class="mb-2 block font-medium text-slate-700"> Password </label>

          <div class="relative">
            <Lock :size="20" class="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />

            <input
              v-model="form.password"
              type="password"
              placeholder="Create a password"
              class="h-14 w-full rounded-2xl border border-slate-300 pl-12 pr-4 outline-none transition focus:border-blue-500"
            />
          </div>
        </div>

        <!-- Register Button -->
        <button
          @click="register"
          :disabled="loading"
          class="flex h-14 w-full items-center justify-center gap-3 rounded-2xl bg-blue-600 font-semibold text-white transition hover:bg-blue-700 active:scale-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          <Loader2 v-if="loading" :size="20" class="animate-spin" />

          <UserPlus v-else :size="20" />

          {{ loading ? 'Creating account...' : 'Register' }}
        </button>

        <p class="text-center text-slate-500">
          Already have an account ؟

          <RouterLink to="/login" class="font-semibold text-blue-600 hover:text-blue-700">
            Login
          </RouterLink>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import { useRouter } from 'vue-router'

import { Lock, Mail, User, UserPlus, AlertCircle, Loader2 } from 'lucide-vue-next'

import AuthService from '@/services/auth.service'
import type { AxiosError } from 'axios'

const router = useRouter()

const form = reactive({
  fullName: '',
  email: '',
  password: '',
})

const loading = ref(false)
const errorMessage = ref('')

async function register() {
  errorMessage.value = ''

  if (!form.fullName.trim()) {
    errorMessage.value = 'Full name is required.'
    return
  }

  if (!form.email.trim()) {
    errorMessage.value = 'Email is required.'
    return
  }

  if (!form.password.trim()) {
    errorMessage.value = 'Password is required.'
    return
  }

  if (form.password.length < 6) {
    errorMessage.value = 'Password must be at least 6 characters.'
    return
  }

  loading.value = true

  try {
    await AuthService.register(form)

    router.push('/login')
  } catch (error) {
    const err = error as AxiosError<{ message: string }>

    errorMessage.value = err.response?.data?.message ?? 'Something went wrong. Please try again.'
  } finally {
    loading.value = false
  }
}
</script>
