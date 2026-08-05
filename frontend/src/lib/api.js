const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

async function request(path, options = {}) {
  const res = await fetch(`${API_BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  })

  if (!res.ok) {
    const data = await res.json().catch(() => ({}))
    const error = new Error('Request failed')
    error.status = res.status
    error.data = data
    throw error
  }

  if (res.status === 204) return null
  return res.json()
}

export function getProjects() {
  return request('/api/projects/')
}

export function getProject(slug) {
  return request(`/api/projects/${slug}/`)
}

export function getTestimonials() {
  return request('/api/testimonials/')
}

export function submitContact(payload) {
  return request('/api/contact/', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}
