import api from './api'

import type { Contact } from '@/types/contact/Contact'
import type { ContactSearch } from '@/types/contact/ContactSearch'
import type { PagedResult } from '@/types/contact/PagedResult'

class ContactsService {
  getAll() {
    return api.get<Contact[]>('/contact')
  }

  getById(id: number) {
    return api.get<Contact>(`/contact/${id}`)
  }

  create(formData: FormData) {
    return api.post('/contact', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  }

  update(id: number, formData: FormData) {
    return api.put(`/contact/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
  }

  delete(id: number) {
    return api.delete(`/contact/${id}`)
  }

  search(dto: ContactSearch) {
    return api.get<PagedResult<Contact>>('/contact/search', { params: dto })
  }

  exportExcel() {
    return api.get('/contact/export', {
      responseType: 'blob',
    })
  }
}

export default new ContactsService()
