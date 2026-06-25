<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 bg-black/45 flex items-center justify-center z-1000 animate-[fadeIn_0.15s_ease]"
    @click="onBackdropClick"
  >
    <div
      class="bg-white rounded-2xl w-full max-w-2xl max-h-[85vh] overflow-y-auto p-8 shadow-2xl flex flex-col gap-5 animate-[slideUp_0.2s_ease]"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex items-start justify-between">
        <div>
          <h2 class="text-2xl font-bold text-gray-900 mb-1">Departments</h2>
          <p class="text-sm text-gray-500">Manage address book departments</p>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <span
            class="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap"
          >
            {{ departments.length }} departments
          </span>

          <button
            class="text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg px-2 py-1 text-lg transition-colors cursor-pointer"
            @click="emit('close')"
            aria-label="Close"
          >
            &#x2715;
          </button>
        </div>
      </div>

      <div class="flex gap-3 items-center">
        <input
          v-model="newDepartmentName"
          type="text"
          class="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition placeholder-gray-400"
          placeholder="Department name"
          @keyup.enter="saveDepartment"
        />

        <button
          class="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold rounded-xl text-sm transition-all cursor-pointer"
          @click="saveDepartment"
        >
          {{ editingDepartmentId !== null ? 'Update' : 'Add' }}
        </button>

        <button
          v-if="editingDepartmentId !== null"
          class="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-sm transition-all cursor-pointer"
          @click="cancelEdit"
        >
          Cancel
        </button>
      </div>

      <div class="flex flex-col gap-2.5">
        <div
          v-for="department in departments"
          :key="department.id"
          class="group flex items-center gap-3.5 px-4 py-3.5 border border-gray-200 hover:border-blue-200 hover:shadow-sm rounded-xl bg-white transition-all"
        >
          <div class="flex items-center justify-center w-9 h-9 bg-blue-50 rounded-lg shrink-0">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="none"
              viewBox="0 0 24 24"
              stroke="#3b82f6"
              stroke-width="1.8"
            >
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11M8 14v3m4-3v3m4-3v3"
              />
            </svg>
          </div>

          <span class="flex-1 text-sm font-medium text-gray-900">
            {{ department.name }}
          </span>

          <button
            class="opacity-0 group-hover:opacity-100 text-blue-500 hover:text-blue-700 px-2 py-1 transition-all cursor-pointer"
            @click="startEdit(department)"
          >
            Edit
          </button>

          <button
            class="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 hover:bg-red-50 p-1 rounded-md flex items-center transition-all cursor-pointer"
            @click="deleteDepartment(department.id)"
            aria-label="Delete department"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              stroke-width="2"
            >
              <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div v-if="departments.length === 0" class="text-center py-8 text-gray-400 text-sm">
          No departments yet. Add your first department above.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Department } from '@/types/department/department'

defineProps<{
  isOpen: boolean
  departments: Department[]
}>()

const emit = defineEmits<{
  close: []
  addDepartment: [name: string]
  updateDepartment: [{ id: number; name: string }]
  deleteDepartment: [id: number]
}>()

const newDepartmentName = ref('')
const editingDepartmentId = ref<number | null>(null)

function saveDepartment() {
  const trimmed = newDepartmentName.value.trim()

  if (!trimmed) return

  if (editingDepartmentId.value !== null) {
    emit('updateDepartment', {
      id: editingDepartmentId.value,
      name: trimmed,
    })
  } else {
    emit('addDepartment', trimmed)
  }

  resetForm()
}

function startEdit(department: Department) {
  editingDepartmentId.value = department.id
  newDepartmentName.value = department.name
}

function cancelEdit() {
  resetForm()
}

function resetForm() {
  editingDepartmentId.value = null
  newDepartmentName.value = ''
}

function deleteDepartment(id: number) {
  emit('deleteDepartment', id)
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === event.currentTarget) {
    emit('close')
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
