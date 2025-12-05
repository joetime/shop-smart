import { useState, useEffect } from 'react'
import { useAuth } from './hooks/useAuth'
import ImageUpload from './components/ImageUpload'
import GroceryList from './components/GroceryList'
import Header from './components/Header'
import { extractTextFromImage } from './utils/ocr'
import { processGroceryItems } from './utils/categorization'
import './App.css'

function App() {
  const { user, login, logout, isAuthenticated } = useAuth()
  const [items, setItems] = useState([])
  const [isScanning, setIsScanning] = useState(false)

  // Load items from localStorage on mount
  useEffect(() => {
    if (isAuthenticated) {
      const savedItems = localStorage.getItem(`groceryList_${user.id}`)
      if (savedItems) {
        try {
          setItems(JSON.parse(savedItems))
        } catch (e) {
          console.error('Failed to load saved items:', e)
        }
      }
    }
  }, [isAuthenticated, user.id])

  // Save items to localStorage whenever they change
  useEffect(() => {
    if (isAuthenticated && items.length > 0) {
      localStorage.setItem(`groceryList_${user.id}`, JSON.stringify(items))
    }
  }, [items, isAuthenticated, user.id])

  const handleImageUpload = async (imageFile) => {
    setIsScanning(true)
    try {
      // Extract text from image using OCR
      const extractedText = await extractTextFromImage(imageFile)
      
      // Process and categorize the items
      const processedItems = processGroceryItems(extractedText)
      
      setItems(prevItems => {
        // Merge with existing items, avoiding duplicates
        const existingTexts = new Set(prevItems.map(item => item.text.toLowerCase()))
        const newItems = processedItems.filter(item => 
          !existingTexts.has(item.text.toLowerCase())
        )
        return [...prevItems, ...newItems]
      })
    } catch (error) {
      console.error('Scan failed:', error)
      alert('Failed to scan image. Please try again.')
    } finally {
      setIsScanning(false)
    }
  }

  const handleToggleItem = (itemId) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, checked: !item.checked } : item
      )
    )
  }

  const handleClearList = () => {
    if (window.confirm('Are you sure you want to clear all items?')) {
      setItems([])
      if (isAuthenticated) {
        localStorage.removeItem(`groceryList_${user.id}`)
      }
    }
  }

  const handleRemoveItem = (itemId) => {
    setItems(prevItems => prevItems.filter(item => item.id !== itemId))
  }

  if (!isAuthenticated) {
    return (
      <div className="auth-container">
        <div className="auth-card">
          <h1>Grocery List Scanner</h1>
          <p>Scan handwritten grocery lists and organize them by store section</p>
          <button className="auth-button" onClick={login}>
            Get Started
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <Header user={user} onLogout={logout} onClearList={handleClearList} hasItems={items.length > 0} />
      <main className="main-content">
        <ImageUpload onUpload={handleImageUpload} isScanning={isScanning} />
        {items.length > 0 && (
          <GroceryList
            items={items}
            onToggleItem={handleToggleItem}
            onRemoveItem={handleRemoveItem}
          />
        )}
      </main>
    </div>
  )
}

export default App
