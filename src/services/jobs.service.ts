import api from '@/services/api'
import type { Job } from '@/types/job/Job'
class JobsService {
  async getAll() {
    return await api.get('/Job')
  }

  async getById(id: number) {
    return await api.get(`/Job/${id}`)
  }

  async create(job: Job) {
    return await api.post('/Job', job)
  }

  async update(id: number, job: Job) {
    return await api.put(`/Job/${id}`, job)
  }

  async delete(id: number) {
    return await api.delete(`/Job/${id}`)
  }
}

export default new JobsService()
