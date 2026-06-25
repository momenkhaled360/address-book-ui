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
          <h2 class="text-2xl font-bold text-gray-900 mb-1">Jobs</h2>
          <p class="text-sm text-gray-500">Manage address book jobs</p>
        </div>

        <div class="flex items-center gap-3 shrink-0">
          <span
            class="bg-blue-50 text-blue-700 text-xs font-semibold px-3 py-1 rounded-full whitespace-nowrap"
          >
            {{ jobs.length }} jobs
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
          v-model="newJobName"
          type="text"
          class="flex-1 px-4 py-3 border border-gray-200 rounded-xl text-sm text-gray-900 outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 transition placeholder-gray-400"
          placeholder="Job name"
          @keyup.enter="saveJob"
        />

        <button
          class="px-6 py-3 bg-blue-600 hover:bg-blue-700 active:scale-95 text-white font-semibold rounded-xl text-sm transition-all cursor-pointer"
          @click="saveJob"
        >
          {{ editingJobId !== null ? 'Update' : 'Add' }}
        </button>

        <button
          v-if="editingJobId !== null"
          class="px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-sm transition-all cursor-pointer"
          @click="cancelEdit"
        >
          Cancel
        </button>
      </div>

      <div class="flex flex-col gap-2.5">
        <div
          v-for="job in jobs"
          :key="job.id"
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
                d="M20 7H4a2 2 0 00-2 2v10a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z"
              />
              <path
                stroke-linecap="round"
                stroke-linejoin="round"
                d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"
              />
            </svg>
          </div>

          <span class="flex-1 text-sm font-medium text-gray-900">
            {{ job.name }}
          </span>

          <button
            class="opacity-0 group-hover:opacity-100 text-blue-500 hover:text-blue-700 px-2 py-1 transition-all cursor-pointer"
            @click="startEdit(job)"
          >
            Edit
          </button>

          <button
            class="opacity-0 group-hover:opacity-100 text-gray-300 hover:text-red-500 hover:bg-red-50 p-1 rounded-md flex items-center transition-all cursor-pointer"
            @click="deleteJob(job.id)"
            aria-label="Delete job"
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

        <div v-if="jobs.length === 0" class="text-center py-8 text-gray-400 text-sm">
          No jobs yet. Add your first job above.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import type { Job } from '@/types/job/Job'

defineProps<{
  isOpen: boolean
  jobs: Job[]
}>()

const emit = defineEmits<{
  close: []
  addJob: [name: string]
  updateJob: [{ id: number; name: string }]
  deleteJob: [id: number]
}>()

const newJobName = ref('')
const editingJobId = ref<number | null>(null)

function saveJob() {
  const trimmed = newJobName.value.trim()

  if (!trimmed) return

  if (editingJobId.value !== null) {
    emit('updateJob', {
      id: editingJobId.value,
      name: trimmed,
    })
  } else {
    emit('addJob', trimmed)
  }

  resetForm()
}

function startEdit(job: Job) {
  editingJobId.value = job.id
  newJobName.value = job.name
}

function cancelEdit() {
  resetForm()
}

function resetForm() {
  editingJobId.value = null
  newJobName.value = ''
}

function deleteJob(id: number) {
  emit('deleteJob', id)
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
