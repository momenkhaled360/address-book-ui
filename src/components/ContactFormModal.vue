<template>
  <div
    v-if="isOpen"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/45 animate-[fadeIn_0.15s_ease]"
    @click="onBackdropClick"
  >
    <div
      class="bg-white rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto shadow-2xl animate-[slideUp_0.2s_ease]"
      role="dialog"
      aria-modal="true"
    >
      <div class="flex items-start justify-between px-8 pt-8 pb-4">
        <div>
          <h2 class="text-2xl font-bold text-gray-900">
            {{ isEditMode ? 'Edit Contact' : 'Add Contact' }}
          </h2>
          <p class="text-sm text-gray-500 mt-0.5">
            {{
              isEditMode
                ? 'Update contact information.'
                : 'Create a new contact for your address book.'
            }}
          </p>
        </div>
        <button
          class="text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg px-2 py-1 text-lg transition-colors cursor-pointer"
          @click="emit('close')"
          aria-label="Close"
        >
          &#x2715;
        </button>
      </div>

      <div class="px-8 pb-8 flex flex-col gap-6">
        <div class="flex gap-6">
          <div class="flex flex-col gap-2">
            <span class="text-xs font-semibold text-slate-400 tracking-widest uppercase"
              >Photo</span
            >
            <div
              class="w-40 h-52 rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50 flex flex-col items-center justify-center cursor-pointer hover:border-blue-300 hover:bg-blue-50 transition-all overflow-hidden"
              @click="triggerFileInput"
            >
              <img
                v-if="photoPreview"
                :src="photoPreview"
                class="w-full h-full object-cover"
                alt="Preview"
              />
              <template v-else>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="32"
                  height="32"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="#94a3b8"
                  stroke-width="1.5"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    d="M3 16.5V19a1 1 0 001 1h16a1 1 0 001-1v-2.5M16 9l-4-4-4 4M12 5v11"
                  />
                </svg>
                <span class="text-xs text-slate-400 mt-2 text-center px-2"
                  >Click to upload a photo</span
                >
                <span class="text-xs text-slate-300 mt-1">PNG or JPG, up to 5MB</span>
              </template>
            </div>
            <input
              ref="fileInput"
              type="file"
              accept="image/png, image/jpeg"
              class="hidden"
              @change="onFileChange"
            />
          </div>

          <div class="flex-1 flex flex-col gap-4">
            <div>
              <span class="text-xs font-semibold text-slate-400 tracking-widest uppercase"
                >Basic Information</span
              >
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-medium text-slate-700">Full name</label>
              <input
                v-model="form.fullName"
                type="text"
                placeholder="Enter full name"
                class="h-11 rounded-xl border border-slate-200 px-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div class="grid grid-cols-2 gap-4">
              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-slate-700">Job title</label>
                <select
                  v-model="form.jobId"
                  class="h-11 rounded-xl border border-slate-200 px-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                >
                  <option :value="0" disabled>Select job</option>
                  <option v-for="job in jobs" :key="job.id" :value="job.id">{{ job.name }}</option>
                </select>
              </div>

              <div class="flex flex-col gap-1.5">
                <label class="text-sm font-medium text-slate-700">Department</label>
                <select
                  v-model="form.departmentId"
                  class="h-11 rounded-xl border border-slate-200 px-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
                >
                  <option :value="0" disabled>Select department</option>
                  <option v-for="dept in departments" :key="dept.id" :value="dept.id">
                    {{ dept.name }}
                  </option>
                </select>
              </div>
            </div>
          </div>
        </div>

        <div class="flex flex-col gap-4">
          <span class="text-xs font-semibold text-slate-400 tracking-widest uppercase"
            >Contact Details</span
          >

          <div class="grid grid-cols-2 gap-4">
            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-medium text-slate-700">Mobile number</label>
              <input
                v-model="form.mobileNumber"
                type="text"
                placeholder="01xxxxxxxxx"
                class="h-11 rounded-xl border border-slate-200 px-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-medium text-slate-700">Email</label>
              <input
                v-model="form.email"
                type="email"
                placeholder="example@email.com"
                class="h-11 rounded-xl border border-slate-200 px-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-medium text-slate-700">Date of birth</label>
              <input
                v-model="form.dateOfBirth"
                type="date"
                class="h-11 rounded-xl border border-slate-200 px-4 text-sm text-slate-700 outline-none transition-all focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            <div class="flex flex-col gap-1.5">
              <label class="text-sm font-medium text-slate-700">Password</label>
              <input
                v-model="form.password"
                type="password"
                placeholder="••••••••••"
                class="h-11 rounded-xl border border-slate-200 px-4 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          <div class="flex flex-col gap-1.5">
            <label class="text-sm font-medium text-slate-700">Address</label>
            <textarea
              v-model="form.address"
              placeholder="Enter address"
              rows="3"
              class="rounded-xl border border-slate-200 px-4 py-3 text-sm text-slate-700 outline-none transition-all placeholder:text-slate-400 focus:border-blue-400 focus:ring-2 focus:ring-blue-100 resize-none"
            />
          </div>
        </div>

        <div class="flex justify-end gap-3 pt-2">
          <button
            @click="emit('close')"
            class="px-6 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-slate-700 font-medium text-sm hover:bg-slate-100 transition-all cursor-pointer"
          >
            Cancel
          </button>
          <button
            @click="onSubmit"
            class="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-sm transition-all active:scale-95 cursor-pointer"
          >
            {{ isEditMode ? 'Save Changes' : 'Save Contact' }}
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive, watch, computed } from 'vue'
import type { Job } from '@/types/job/Job'
import type { Department } from '@/types/department/department'
import type { Contact } from '@/types/contact/Contact'

const props = defineProps<{
  isOpen: boolean
  jobs: Job[]
  departments: Department[]
  contact?: Contact | null
}>()

const emit = defineEmits<{
  close: []
  save: [formData: FormData]
}>()

const isEditMode = computed(() => !!props.contact)

const fileInput = ref<HTMLInputElement | null>(null)
const photoPreview = ref<string | null>(null)
const photoFile = ref<File | null>(null)

const form = reactive({
  fullName: '',
  jobId: 0,
  departmentId: 0,
  mobileNumber: '',
  email: '',
  dateOfBirth: '',
  password: '',
  address: '',
})

watch(
  () => props.contact,
  (contact) => {
    if (contact) {
      form.fullName = contact.fullName
      form.jobId = contact.jobId
      form.departmentId = contact.departmentId
      form.mobileNumber = contact.mobileNumber
      form.email = contact.email
      form.dateOfBirth = contact.dateOfBirth?.split('T')[0] ?? ''
      form.password = contact.password
      form.address = contact.address
      photoPreview.value = contact.photo
        ? `https://localhost:7092/images/contacts/${contact.photo}`
        : null
      photoFile.value = null
    } else {
      resetForm()
    }
  },
  { immediate: true, deep: true },
)

function resetForm() {
  form.fullName = ''
  form.jobId = 0
  form.departmentId = 0
  form.mobileNumber = ''
  form.email = ''
  form.dateOfBirth = ''
  form.password = ''
  form.address = ''
  photoPreview.value = null
  photoFile.value = null
}

function triggerFileInput() {
  fileInput.value?.click()
}

function onFileChange(event: Event) {
  const file = (event.target as HTMLInputElement).files?.[0]
  if (!file) return

  photoFile.value = file
  photoPreview.value = URL.createObjectURL(file)
}

function onSubmit() {
  const formData = new FormData()

  formData.append('fullName', form.fullName)
  formData.append('jobId', String(form.jobId))
  formData.append('departmentId', String(form.departmentId))
  formData.append('mobileNumber', form.mobileNumber)
  formData.append('email', form.email)
  formData.append('dateOfBirth', form.dateOfBirth)
  formData.append('password', form.password)
  formData.append('address', form.address)

  if (photoFile.value) {
    formData.append('photo', photoFile.value)
  }

  emit('save', formData)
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
