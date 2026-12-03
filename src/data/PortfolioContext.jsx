import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { defaultPortfolio } from './defaultPortfolio.js'

const PortfolioContext = createContext(null)

async function requestJson(path, options = {}) {
  const response = await fetch(path, {
    credentials: 'same-origin',
    headers: {
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
    ...options,
  })
  const data = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(data.error || 'The request could not be completed.')
  return data
}

export const api = {
  getPortfolio: () => requestJson('/api/portfolio'),
  getSession: () => requestJson('/api/admin/session'),
  login: (username, password) =>
    requestJson('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ username, password }),
    }),
  logout: () => requestJson('/api/admin/logout', { method: 'POST' }),
  savePortfolio: (portfolio) =>
    requestJson('/api/admin/portfolio', {
      method: 'PUT',
      body: JSON.stringify(portfolio),
    }),
  uploadCv: async (file) => {
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = () => reject(new Error('Could not read the selected PDF.'))
      reader.readAsDataURL(file)
    })
    return requestJson('/api/admin/cv', {
      method: 'PUT',
      body: JSON.stringify({ fileName: file.name, data }),
    })
  },
  deleteCv: () => requestJson('/api/admin/cv', { method: 'DELETE' }),
  uploadProjectImage: async (projectId, file) => {
    const data = await new Promise((resolve, reject) => {
      const reader = new FileReader()
      reader.onload = () => resolve(reader.result)
      reader.onerror = () => reject(new Error('Could not read the selected image.'))
      reader.readAsDataURL(file)
    })
    return requestJson(`/api/admin/project-images/${encodeURIComponent(projectId)}`, {
      method: 'PUT',
      body: JSON.stringify({ fileName: file.name, data }),
    })
  },
  changeCredentials: (credentials) =>
    requestJson('/api/admin/credentials', {
      method: 'PUT',
      body: JSON.stringify(credentials),
    }),
}

export function PortfolioProvider({ children }) {
  const [portfolio, setPortfolio] = useState(defaultPortfolio)
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')

  const refresh = useCallback(async () => {
    setLoadError('')
    try {
      const data = await api.getPortfolio()
      const { updatedAt, ...content } = data
      setPortfolio(content)
    } catch (error) {
      setLoadError(error.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const save = useCallback(async (nextPortfolio) => {
    const result = await api.savePortfolio(nextPortfolio)
    const { updatedAt, ...content } = result.portfolio
    setPortfolio(content)
    return content
  }, [])

  const value = useMemo(
    () => ({ portfolio, loading, loadError, refresh, save }),
    [portfolio, loading, loadError, refresh, save],
  )

  return <PortfolioContext.Provider value={value}>{children}</PortfolioContext.Provider>
}

export function usePortfolio() {
  const value = useContext(PortfolioContext)
  if (!value) throw new Error('usePortfolio must be used within PortfolioProvider.')
  return value
}
