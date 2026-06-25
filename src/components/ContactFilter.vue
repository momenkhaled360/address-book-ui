<template>
  <div class="mb-6 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
    <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      <input
        v-model="filters.keyword"
        class="h-14 rounded-2xl border border-slate-200 px-4 text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
        placeholder="Search name, email, mobile..."
      />

      <select
        v-model="filters.jobId"
        class="h-14 rounded-2xl border border-slate-200 px-4 text-slate-700 outline-none transition-all focus:border-violet-300 focus:ring-4 focus:ring-violet-100"
      >
        <option :value="null">All jobs</option>
        <option v-for="job in jobs" :key="job.id" :value="job.id">{{ job.name }}</option>
      </select>

      <select
        v-model="filters.departmentId"
        class="h-14 rounded-2xl border border-slate-200 px-4 text-slate-700 outline-none transition-all focus:border-blue-300 focus:ring-4 focus:ring-blue-100"
      >
        <option :value="null">All departments</option>
        <option v-for="department in departments" :key="department.id" :value="department.id">
          {{ department.name }}
        </option>
      </select>

      <input
        v-model="filters.dateOfBirthFrom"
        class="h-14 rounded-2xl border border-slate-200 px-4 text-slate-700 outline-none transition-all focus:border-cyan-300 focus:ring-4 focus:ring-cyan-100"
        type="date"
      />

      <input
        v-model="filters.dateOfBirthTo"
        class="h-14 rounded-2xl border border-slate-200 px-4 text-slate-700 outline-none transition-all focus:border-cyan-300 focus:ring-4 focus:ring-cyan-100"
        type="date"
      />

      <div class="flex items-center gap-3">
        <button
          @click="onSearch"
          class="flex h-14 flex-1 items-center justify-center gap-2 rounded-2xl bg-blue-600 px-6 font-medium text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-md active:scale-95"
        >
          <Search :size="18" />
          Search
        </button>

        <button
          @click="onClear"
          class="flex h-14 items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-slate-50 px-6 font-medium text-slate-700 transition-all duration-200 hover:bg-slate-100 hover:shadow-sm active:scale-95"
        >
          <RotateCcw :size="18" />
          Clear
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { Search, RotateCcw } from 'lucide-vue-next'
import type { Job } from '@/types/job/Job'
import type { Department } from '@/types/department/department'
import type { ContactSearch } from '@/types/contact/ContactSearch'

defineProps<{
  jobs: Job[]
  departments: Department[]
}>()

const emit = defineEmits<{
  search: [criteria: ContactSearch]
}>()

const filters = reactive({
  keyword: '',
  jobId: null as number | null,
  departmentId: null as number | null,
  dateOfBirthFrom: '',
  dateOfBirthTo: '',
})

function onSearch() {
  emit('search', {
    keyword: filters.keyword || undefined,
    jobId: filters.jobId ?? undefined,
    departmentId: filters.departmentId ?? undefined,
    dateOfBirthFrom: filters.dateOfBirthFrom || undefined,
    dateOfBirthTo: filters.dateOfBirthTo || undefined,
    pageNumber: 1,
    pageSize: 10,
  })
}

function onClear() {
  filters.keyword = ''
  filters.jobId = null
  filters.departmentId = null
  filters.dateOfBirthFrom = ''
  filters.dateOfBirthTo = ''

  emit('search', {
    pageNumber: 1,
    pageSize: 10,
  })
}
</script>
