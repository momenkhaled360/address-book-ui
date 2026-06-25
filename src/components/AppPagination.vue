<template>
  <div
    v-if="totalPages > 1"
    class="mt-6 flex flex-col gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between"
  >
    <p class="text-center text-sm text-slate-500 sm:text-left">
      Showing {{ rangeStart }} - {{ rangeEnd }} of {{ total }} contacts
    </p>

    <div class="flex flex-wrap items-center justify-center gap-2">
      <button
        :disabled="currentPage === 1"
        @click="emit('page-change', currentPage - 1)"
        class="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-300 bg-slate-50 text-slate-700 transition-all duration-200 hover:bg-slate-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronLeft :size="18" />
      </button>

      <template v-for="page in visiblePages" :key="page">
        <span v-if="page === '...'" class="px-1 text-slate-400">...</span>

        <button
          v-else
          @click="emit('page-change', page)"
          :class="[
            'flex h-11 w-11 items-center justify-center rounded-2xl font-medium transition-all duration-200',
            page === currentPage
              ? 'bg-blue-600 font-semibold text-white shadow-sm'
              : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50',
          ]"
        >
          {{ page }}
        </button>
      </template>

      <button
        :disabled="currentPage === totalPages"
        @click="emit('page-change', currentPage + 1)"
        class="flex h-11 w-11 items-center justify-center rounded-2xl border border-slate-300 bg-slate-50 text-slate-700 transition-all duration-200 hover:bg-slate-100 active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
      >
        <ChevronRight :size="18" />
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { ChevronLeft, ChevronRight } from 'lucide-vue-next'

const props = defineProps<{
  total: number
  currentPage: number
  pageSize?: number
}>()

const emit = defineEmits<{
  'page-change': [page: number]
}>()

const pageSize = computed(() => props.pageSize ?? 10)

const totalPages = computed(() => Math.ceil(props.total / pageSize.value))

const rangeStart = computed(() => (props.currentPage - 1) * pageSize.value + 1)
const rangeEnd = computed(() => Math.min(props.currentPage * pageSize.value, props.total))

const visiblePages = computed(() => {
  const total = totalPages.value
  const current = props.currentPage
  const pages: (number | '...')[] = []

  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1)
  }

  pages.push(1)

  if (current > 3) pages.push('...')

  const start = Math.max(2, current - 1)
  const end = Math.min(total - 1, current + 1)

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (current < total - 2) pages.push('...')

  pages.push(total)

  return pages
})
</script>
