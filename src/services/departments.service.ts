import api from '@/services/api'
import type { Job } from '@/types/job/Job'
class DepartmentsService {
  async getAll() {
    return await api.get('/department')
  }

  async getById(id: number) {
    return await api.get(`/department/${id}`)
  }

  async create(job: Job) {
    return await api.post('/department', job)
  }

  async update(id: number, job: Job) {
    return await api.put(`/department/${id}`, job)
  }

  async delete(id: number) {
    return await api.delete(`/department/${id}`)
  }
}

export default new DepartmentsService()
