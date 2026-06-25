<template>
  <div
    class="mb-6 flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
  >
    <div class="flex items-center gap-4">
      <div class="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-50">
        <BookUser :size="34" class="text-blue-600" />
      </div>

      <h1 class="text-4xl font-bold text-slate-800">Address Book</h1>
    </div>

    <div class="flex flex-wrap gap-3">
      <button
        @click="emit('open-jobs-modal')"
        class="flex items-center gap-2 rounded-2xl border border-violet-300 bg-violet-50 px-5 py-3 text-violet-700 transition hover:-translate-y-0.5 hover:bg-violet-100"
      >
        <Briefcase :size="20" />
        Manage Jobs
      </button>

      <button
        @click="emit('open-departments-modal')"
        class="flex items-center gap-2 rounded-2xl border border-blue-300 bg-blue-50 px-5 py-3 text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-100"
      >
        <Building2 :size="20" />
        Manage Departments
      </button>

      <button
        @click="exportContacts"
        class="flex items-center gap-2 rounded-2xl border border-cyan-300 bg-cyan-50 px-5 py-3 text-cyan-700 transition hover:-translate-y-0.5 hover:bg-cyan-100"
      >
        <Download :size="20" />
        Export
      </button>

      <button
        @click="emit('open-add-contact-modal')"
        class="flex items-center gap-2 rounded-2xl border border-green-300 bg-green-50 px-5 py-3 text-green-700 transition hover:-translate-y-0.5 hover:bg-green-100"
      >
        <Plus :size="20" />
        Add Contact
      </button>

      <button
        @click="logout"
        class="flex items-center gap-2 rounded-2xl border border-red-300 bg-red-50 px-5 py-3 text-red-700 transition hover:-translate-y-0.5 hover:bg-red-100"
      >
        <LogOut :size="20" />
        Logout
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { BookUser, Briefcase, Building2, Download, Plus, LogOut } from 'lucide-vue-next'
import ContactsService from '@/services/contacts.service'
import { useRouter } from 'vue-router'

const router = useRouter()
const emit = defineEmits(['open-jobs-modal', 'open-departments-modal', 'open-add-contact-modal'])

async function exportContacts() {
  try {
    const response = await ContactsService.exportExcel()
    const url = window.URL.createObjectURL(response.data)
    const link = document.createElement('a')
    link.href = url
    link.download = 'contacts.xlsx'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    window.URL.revokeObjectURL(url)
  } catch (error) {
    console.error(error)
  }
}

function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>
