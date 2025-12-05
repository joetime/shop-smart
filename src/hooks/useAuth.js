import { useState, useEffect } from 'react'

/**
 * Simple authentication hook using localStorage
 * In production, this would connect to a real auth service
 */
export function useAuth() {
  const [user, setUser] = useState(null)
  const [isAuthenticated, setIsAuthenticated] = useState(false)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem('groceryApp_user')
    if (savedUser) {
      try {
        const userData = JSON.parse(savedUser)
        setUser(userData)
        setIsAuthenticated(true)
      } catch (e) {
        console.error('Failed to load user session:', e)
      }
    }
  }, [])

  const login = () => {
    // Generate a simple user ID and name
    const userId = `user-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const userName = `User ${Math.floor(Math.random() * 1000)}`
    const userData = {
      id: userId,
      name: userName,
      email: `${userName.toLowerCase().replace(' ', '.')}@example.com`
    }
    
    localStorage.setItem('groceryApp_user', JSON.stringify(userData))
    setUser(userData)
    setIsAuthenticated(true)
  }

  const logout = () => {
    localStorage.removeItem('groceryApp_user')
    setUser(null)
    setIsAuthenticated(false)
  }

  return {
    user,
    isAuthenticated,
    login,
    logout
  }
}
