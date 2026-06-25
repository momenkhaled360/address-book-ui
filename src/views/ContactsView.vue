<template>
  <div class="min-h-screen bg-slate-100 p-6">
    <HeaderBar
      @open-jobs-modal="openJobsModal"
      @open-departments-modal="openDepartmentsModal"
      @open-add-contact-modal="openAddContactModal"
    />

    <ContactFilter :jobs="jobs" :departments="departments" @search="handleSearch" />

    <ContactTable :contacts="contacts" @edit="openEditContactModal" @delete="handleDeleteContact" />

    <AppPagination :total="total" :current-page="currentPage" @page-change="handlePageChange" />

    <ContactFormModal
      :is-open="isContactModalOpen"
      :jobs="jobs"
      :departments="departments"
      :contact="selectedContact"
      @close="closeContactModal"
      @save="handleSaveContact"
    />

    <JobsModal
      :is-open="isJobsModalOpen"
      :jobs="jobs"
      @close="closeJobsModal"
      @add-job="handleAddJob"
      @update-job="handleUpdateJob"
      @delete-job="handleDeleteJob"
    />

    <DepartmentsModal
      :is-open="isDepartmentsModalOpen"
      :departments="departments"
      @close="closeDepartmentsModal"
      @add-department="handleAddDepartment"
      @update-department="handleUpdateDepartment"
      @delete-department="handleDeleteDepartment"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useToast } from 'vue-toastification'
import type { AxiosError } from 'axios'

import HeaderBar from '../components/HeaderBar.vue'
import ContactFilter from '../components/ContactFilter.vue'
import ContactTable from '../components/ContactTable.vue'
import AppPagination from '../components/AppPagination.vue'
import ContactFormModal from '../components/ContactFormModal.vue'
import JobsModal from '../components/JobFormModal.vue'
import DepartmentsModal from '../components/DepartmentFormModal.vue'

import ContactsService from '@/services/contacts.service'
import JobsService from '@/services/jobs.service'
import DepartmentsService from '@/services/departments.service'

import type { Contact } from '@/types/contact/Contact'
import type { Job } from '@/types/job/Job'
import type { Department } from '@/types/department/department.ts'
import type { ContactSearch } from '@/types/contact/ContactSearch'

const toast = useToast()

const contacts = ref<Contact[]>([])
const jobs = ref<Job[]>([])
const departments = ref<Department[]>([])

const total = ref(0)
const currentPage = ref(1)
const pageSize = 10

const loadingContacts = ref(false)
const loadingJobs = ref(false)
const loadingDepartments = ref(false)

const isContactModalOpen = ref(false)
const isJobsModalOpen = ref(false)
const isDepartmentsModalOpen = ref(false)

const selectedContact = ref<Contact | null>(null)

const currentCriteria = ref<ContactSearch>({
  pageNumber: 1,
  pageSize,
})

function getErrorMessage(error: unknown): string {
  const err = error as AxiosError<{ message: string }>
  return err.response?.data?.message ?? 'Something went wrong. Please try again.'
}

async function loadContacts(criteria: ContactSearch) {
  try {
    loadingContacts.value = true
    const response = await ContactsService.search(criteria)
    contacts.value = response.data.items
    total.value = response.data.totalCount
    currentPage.value = response.data.pageNumber
  } catch (error) {
    toast.error(getErrorMessage(error))
  } finally {
    loadingContacts.value = false
  }
}

async function loadJobs() {
  try {
    loadingJobs.value = true
    const response = await JobsService.getAll()
    jobs.value = response.data
  } catch (error) {
    console.error(error)
  } finally {
    loadingJobs.value = false
  }
}

async function loadDepartments() {
  try {
    loadingDepartments.value = true
    const response = await DepartmentsService.getAll()
    departments.value = response.data
  } catch (error) {
    console.error(error)
  } finally {
    loadingDepartments.value = false
  }
}

function handleSearch(criteria: ContactSearch) {
  currentCriteria.value = { ...criteria, pageSize }
  loadContacts(currentCriteria.value)
}

function handlePageChange(page: number) {
  currentCriteria.value = { ...currentCriteria.value, pageNumber: page }
  loadContacts(currentCriteria.value)
}

function openAddContactModal() {
  selectedContact.value = null
  isContactModalOpen.value = true
}

function openEditContactModal(contact: Contact) {
  selectedContact.value = contact
  isContactModalOpen.value = true
}

function closeContactModal() {
  isContactModalOpen.value = false
  selectedContact.value = null
}

async function handleSaveContact(formData: FormData) {
  try {
    if (selectedContact.value) {
      await ContactsService.update(selectedContact.value.id, formData)
      toast.success('Contact updated successfully!')
    } else {
      await ContactsService.create(formData)
      toast.success('Contact added successfully!')
    }
    closeContactModal()
    await loadContacts(currentCriteria.value)
  } catch (error) {
    toast.error(getErrorMessage(error))
  }
}

async function handleDeleteContact(id: number) {
  try {
    await ContactsService.delete(id)
    toast.success('Contact deleted successfully!')
    await loadContacts(currentCriteria.value)
  } catch (error) {
    toast.error(getErrorMessage(error))
  }
}

function openJobsModal() {
  isJobsModalOpen.value = true
}
function closeJobsModal() {
  isJobsModalOpen.value = false
}
function openDepartmentsModal() {
  isDepartmentsModalOpen.value = true
}
function closeDepartmentsModal() {
  isDepartmentsModalOpen.value = false
}

onMounted(async () => {
  await Promise.all([loadContacts(currentCriteria.value), loadJobs(), loadDepartments()])
})

async function handleAddJob(name: string) {
  try {
    await JobsService.create({ id: 0, name })
    toast.success('Job added successfully!')
    await loadJobs()
  } catch (error) {
    toast.error(getErrorMessage(error))
  }
}

async function handleUpdateJob(payload: { id: number; name: string }) {
  try {
    await JobsService.update(payload.id, { id: payload.id, name: payload.name })
    toast.success('Job updated successfully!')
    await loadJobs()
  } catch (error) {
    toast.error(getErrorMessage(error))
  }
}

async function handleDeleteJob(id: number) {
  try {
    await JobsService.delete(id)
    toast.success('Job deleted successfully!')
    await loadJobs()
  } catch (error) {
    toast.error(getErrorMessage(error))
  }
}

async function handleAddDepartment(name: string) {
  try {
    await DepartmentsService.create({ id: 0, name })
    toast.success('Department added successfully!')
    await loadDepartments()
  } catch (error) {
    toast.error(getErrorMessage(error))
  }
}

async function handleUpdateDepartment(payload: { id: number; name: string }) {
  try {
    await DepartmentsService.update(payload.id, { id: payload.id, name: payload.name })
    toast.success('Department updated successfully!')
    await loadDepartments()
  } catch (error) {
    toast.error(getErrorMessage(error))
  }
}

async function handleDeleteDepartment(id: number) {
  try {
    await DepartmentsService.delete(id)
    toast.success('Department deleted successfully!')
    await loadDepartments()
  } catch (error) {
    toast.error(getErrorMessage(error))
  }
}
</script>
