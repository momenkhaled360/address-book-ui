<template>
  <div class="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
    <div v-if="contacts.length" class="w-full overflow-x-auto">
      <table class="w-full min-w-[1200px]">
        <thead class="border-b border-slate-200 bg-slate-50">
          <tr>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Photo</th>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Name</th>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Job</th>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Department</th>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Age</th>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Birth Date</th>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Address</th>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Mobile</th>
            <th class="px-4 py-5 text-left text-sm font-semibold text-slate-700">Email</th>
            <th class="px-4 py-5 text-center text-sm font-semibold text-slate-700">Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="contact in contacts"
            :key="contact.id"
            class="border-b border-slate-100 transition-colors hover:bg-slate-50"
          >
            <td class="px-4 py-5">
              <div v-if="contact.photo" class="h-12 w-12 overflow-hidden rounded-full">
                <img
                  :src="`https://localhost:7092/images/contacts/${contact.photo}`"
                  :alt="contact.fullName"
                  class="h-full w-full object-cover"
                />
              </div>
              <div
                v-else
                class="flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 font-semibold text-blue-700"
              >
                {{ contact.fullName.charAt(0) }}
              </div>
            </td>

            <td class="px-4 py-5 font-medium text-slate-800">{{ contact.fullName }}</td>
            <td class="px-4 py-5 text-slate-600">{{ contact.jobName }}</td>
            <td class="px-4 py-5 text-slate-600">{{ contact.departmentName }}</td>
            <td class="px-4 py-5 text-slate-600">{{ contact.age }}</td>
            <td class="px-4 py-5 text-slate-600">{{ contact.dateOfBirth }}</td>
            <td class="max-w-[250px] truncate px-4 py-5 text-slate-600">{{ contact.address }}</td>
            <td class="px-4 py-5 text-slate-600">{{ contact.mobileNumber }}</td>
            <td class="px-4 py-5 text-slate-600">{{ contact.email }}</td>

            <td class="px-4 py-5">
              <div class="flex items-center justify-center gap-2">
                <button
                  @click="emit('edit', contact)"
                  class="flex items-center gap-2 rounded-xl border border-blue-300 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 transition-all duration-200 hover:bg-blue-100 active:scale-95"
                >
                  <Pencil :size="16" />
                  <span class="hidden sm:block">Edit</span>
                </button>

                <button
                  @click="confirmDelete(contact)"
                  class="flex items-center gap-2 rounded-xl border border-red-300 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 transition-all duration-200 hover:bg-red-100 active:scale-95"
                >
                  <Trash2 :size="16" />
                  <span class="hidden sm:block">Delete</span>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div
      v-else
      class="flex min-h-[400px] flex-col items-center justify-center gap-4 px-6 text-center"
    >
      <div class="flex h-20 w-20 items-center justify-center rounded-full bg-slate-100">
        <Inbox :size="40" class="text-slate-400" />
      </div>
      <h3 class="text-xl font-semibold text-slate-700">No contacts found</h3>
      <p class="max-w-sm text-slate-500">Start by adding your first contact.</p>
    </div>
  </div>

  <!-- Confirm Delete Dialog -->
  <div
    v-if="contactToDelete"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/45 animate-[fadeIn_0.15s_ease]"
    @click.self="cancelDelete"
  >
    <div
      class="bg-white rounded-2xl w-full max-w-sm p-8 shadow-2xl flex flex-col gap-5 animate-[slideUp_0.2s_ease]"
    >
      <div class="flex items-center justify-center w-14 h-14 rounded-full bg-red-50 mx-auto">
        <Trash2 :size="26" class="text-red-500" />
      </div>

      <div class="text-center">
        <h3 class="text-lg font-bold text-slate-800">Delete Contact</h3>
        <p class="text-sm text-slate-500 mt-1">
          Are you sure you want to delete
          <span class="font-semibold text-slate-700">{{ contactToDelete.fullName }}</span
          >? This action cannot be undone.
        </p>
      </div>

      <div class="flex gap-3">
        <button
          @click="cancelDelete"
          class="flex-1 px-4 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-700 font-medium text-sm hover:bg-slate-100 transition-all cursor-pointer"
        >
          Cancel
        </button>
        <button
          @click="confirmDeleteAction"
          class="flex-1 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-semibold text-sm transition-all active:scale-95 cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { Inbox, Pencil, Trash2 } from 'lucide-vue-next'
import type { Contact } from '@/types/contact/Contact'

defineProps<{
  contacts: Contact[]
}>()

const emit = defineEmits<{
  edit: [contact: Contact]
  delete: [id: number]
}>()

const contactToDelete = ref<Contact | null>(null)

function confirmDelete(contact: Contact) {
  contactToDelete.value = contact
}

function cancelDelete() {
  contactToDelete.value = null
}

function confirmDeleteAction() {
  if (contactToDelete.value) {
    emit('delete', contactToDelete.value.id)
    contactToDelete.value = null
  }
}
</script>

<style>
@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

@keyframes slideUp {
  from {
    opacity: 0;
    transform: translateY(16px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
