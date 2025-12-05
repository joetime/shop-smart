import {
  type ChangeEvent,
  type FormEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react'
import './App.css'
import type { ChecklistState, GroceryItem, GrocerySection } from './types'
import { GROCERY_SECTIONS } from './constants/categories'
import { scanImageToItems } from './utils/ocr'
import { sectionSortOrder } from './utils/categorize'

const STORAGE_KEY = 'smart-grocery-checklist'
const AUTH_PROFILE_KEY = 'smart-grocery-auth-profile'
const AUTH_SESSION_KEY = 'smart-grocery-auth-session'

interface AuthProfile {
  name: string
  pinHash: string
}

const hashPin = (pin: string) => btoa(`${pin.trim()}::grocery-guardian`)

const confidenceBadge = (confidence: number) => {
  if (confidence >= 80) return { label: 'High confidence', tone: 'high' as const }
  if (confidence >= 55) return { label: 'Needs glance', tone: 'medium' as const }
  return { label: 'Low confidence', tone: 'low' as const }
}

const formatTimestamp = (timestamp?: string) => {
  if (!timestamp) return ''
  try {
    return new Intl.DateTimeFormat(undefined, {
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
    }).format(new Date(timestamp))
  } catch (error) {
    console.error('Failed to format timestamp', error)
    return ''
  }
}

function App() {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [items, setItems] = useState<GroceryItem[]>([])
  const [imagePreview, setImagePreview] = useState<string | undefined>()
  const [lastUpdated, setLastUpdated] = useState<string | undefined>()
  const [status, setStatus] = useState<'idle' | 'scanning' | 'ready'>('idle')
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState<string | null>(null)

  const [profile, setProfile] = useState<AuthProfile | null>(null)
  const [sessionName, setSessionName] = useState<string | null>(null)
  const [pinInput, setPinInput] = useState('')
  const [newName, setNewName] = useState('')
  const [newPin, setNewPin] = useState('')
  const [confirmPin, setConfirmPin] = useState('')
  const [authError, setAuthError] = useState<string | null>(null)

  const isAuthenticated = Boolean(sessionName)
  const showAuthGate = !isAuthenticated

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (!stored) return
    try {
      const parsed: ChecklistState = JSON.parse(stored)
      setItems(parsed.items ?? [])
      setImagePreview(parsed.imagePreview)
      setLastUpdated(parsed.lastUpdated)
      setStatus(parsed.items?.length ? 'ready' : 'idle')
    } catch (parseError) {
      console.warn('Unable to parse saved checklist', parseError)
    }
  }, [])

  useEffect(() => {
    const savedProfile = localStorage.getItem(AUTH_PROFILE_KEY)
    if (savedProfile) {
      try {
        const parsed: AuthProfile = JSON.parse(savedProfile)
        setProfile(parsed)
        const savedSession = localStorage.getItem(AUTH_SESSION_KEY)
        if (savedSession) {
          setSessionName(savedSession)
        }
      } catch (error) {
        console.warn('Unable to parse auth profile', error)
      }
    }
  }, [])

  useEffect(() => {
    const payload: ChecklistState = {
      items,
      imagePreview,
      lastUpdated,
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload))
  }, [items, imagePreview, lastUpdated])

  useEffect(() => {
    if (profile) {
      localStorage.setItem(AUTH_PROFILE_KEY, JSON.stringify(profile))
    } else {
      localStorage.removeItem(AUTH_PROFILE_KEY)
    }
  }, [profile])

  useEffect(() => {
    if (sessionName) {
      localStorage.setItem(AUTH_SESSION_KEY, sessionName)
    } else {
      localStorage.removeItem(AUTH_SESSION_KEY)
    }
  }, [sessionName])

  useEffect(() => () => {
    if (imagePreview?.startsWith('blob:')) {
      URL.revokeObjectURL(imagePreview)
    }
  }, [imagePreview])

  const groupedItems = useMemo(() => {
    const groups = new Map<GrocerySection, GroceryItem[]>()
    for (const section of GROCERY_SECTIONS) {
      groups.set(section, [])
    }
    items.forEach((item) => {
      const bucket = groups.get(item.section) ?? groups.get('Other')!
      bucket.push(item)
    })
    return [...groups.entries()]
      .filter(([, sectionItems]) => sectionItems.length > 0)
      .sort(([a], [b]) => sectionSortOrder(a, b))
  }, [items])

  const handleToggle = (itemId: string) => {
    if (!isAuthenticated) return
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId
          ? {
              ...item,
              completed: !item.completed,
            }
          : item,
      ),
    )
    setLastUpdated(new Date().toISOString())
  }

  const handleClear = () => {
    if (!items.length) return
    if (!confirm('Clear the current scan and checklist?')) return
    setItems([])
    setImagePreview(undefined)
    setLastUpdated(new Date().toISOString())
    setStatus('idle')
    setError(null)
  }

  const handleFileSelection = async (event: ChangeEvent<HTMLInputElement>) => {
    if (!isAuthenticated) return
    const file = event.target.files?.[0]
    if (!file) return
    await scanFile(file)
    event.target.value = ''
  }

  const scanFile = async (file: File) => {
    setError(null)
    setStatus('scanning')
    setProgress(0)
    const previewUrl = URL.createObjectURL(file)
    setImagePreview(previewUrl)
    try {
      const scannedItems = await scanImageToItems(file, {
        onProgress: (value) => setProgress(Math.round(value * 100)),
      })
      if (!scannedItems.length) {
        setError('No text detected. Try a clearer photo or better lighting.')
        setStatus('idle')
        return
      }
      setItems(scannedItems)
      setLastUpdated(new Date().toISOString())
      setStatus('ready')
    } catch (scanError) {
      console.error(scanError)
      setError('Scanning failed. Please retry or use a different photo.')
      setStatus('idle')
    }
  }

  const handleSignOut = () => {
    setSessionName(null)
    setPinInput('')
  }

  const handleResetProfile = () => {
    if (!confirm('Remove the saved household and PIN from this device?')) return
    setProfile(null)
    setSessionName(null)
    setPinInput('')
    setNewName('')
    setNewPin('')
    setConfirmPin('')
    setAuthError(null)
  }

  const handleCreateAccount = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setAuthError(null)
    const trimmedName = newName.trim()
    if (trimmedName.length < 2) {
      setAuthError('Add a name with at least 2 characters.')
      return
    }
    if (!/^[0-9]{4,}$/.test(newPin)) {
      setAuthError('PIN must be at least 4 digits.')
      return
    }
    if (newPin !== confirmPin) {
      setAuthError('Pins do not match.')
      return
    }
    const nextProfile: AuthProfile = {
      name: trimmedName,
      pinHash: hashPin(newPin),
    }
    setProfile(nextProfile)
    setSessionName(nextProfile.name)
    setNewName('')
    setNewPin('')
    setConfirmPin('')
  }

  const handleSignIn = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!profile) return
    if (hashPin(pinInput) === profile.pinHash) {
      setSessionName(profile.name)
      setPinInput('')
      setAuthError(null)
      return
    }
    setAuthError('Incorrect PIN. Try again.')
  }

  const emptyState = status === 'idle' && !items.length

  return (
    <>
      <div className={`app-shell ${showAuthGate ? 'blurred' : ''}`} aria-hidden={showAuthGate}>
        <header className="app-header">
          <div>
            <p className="eyebrow">Grocery Vision</p>
            <h1>Scan. Sort. Shop.</h1>
          </div>
          <div className="header-actions">
            {sessionName && <div className="user-chip">{sessionName}</div>}
            {sessionName && (
              <button className="ghost" onClick={handleSignOut}>
                Sign out
              </button>
            )}
            <button className="clear-button" onClick={handleClear} disabled={!items.length}>
              Reset
            </button>
          </div>
        </header>

        <section className="upload-card">
          <div className="upload-row">
            <div>
              <p className="upload-title">Upload handwritten list</p>
              <p className="upload-subtitle">
                Snap a photo or choose an existing image. Scanning starts instantly.
              </p>
            </div>
            <button
              className="primary"
              onClick={() => isAuthenticated && fileInputRef.current?.click()}
              disabled={!isAuthenticated}
            >
              Upload photo
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileSelection}
              hidden
            />
          </div>
          {status === 'scanning' && (
            <div className="scan-progress">
              <div className="bar" style={{ width: `${progress}%` }} />
              <p>Scanning… {progress}%</p>
            </div>
          )}
          {imagePreview && (
            <div className="preview">
              <img src={imagePreview} alt="Latest grocery list" />
              <div>
                <p className="preview-label">Source</p>
                <p className="preview-meta">{formatTimestamp(lastUpdated) || 'Just now'}</p>
              </div>
            </div>
          )}
          {error && <p className="error-text">{error}</p>}
        </section>

        <section className="checklist-card">
          {emptyState && (
            <div className="empty-state">
              <p>Awaiting your next list.</p>
              <p className="empty-subtext">Upload a photo to build your aisle-by-aisle plan.</p>
            </div>
          )}

          {!emptyState && (
            <>
              <div className="meta-row">
                <p>
                  {items.filter((item) => item.completed).length}/{items.length} items checked
                </p>
                {lastUpdated && <p className="timestamp">Updated {formatTimestamp(lastUpdated)}</p>}
              </div>
              {groupedItems.map(([section, sectionItems]) => (
                <div className="section" key={section}>
                  <div className="section-header">
                    <p>{section}</p>
                    <span>{sectionItems.length}</span>
                  </div>
                  <div className="section-items">
                    {sectionItems.map((item) => {
                      const badge = confidenceBadge(item.confidence)
                      return (
                        <button
                          key={item.id}
                          className={`item-row ${item.completed ? 'completed' : ''}`}
                          onClick={() => handleToggle(item.id)}
                          disabled={!isAuthenticated}
                        >
                          <span className="checkbox" aria-hidden="true" />
                          <span className="item-copy">
                            <span className="label">{item.label}</span>
                            <span className={`confidence ${badge.tone}`}>
                              {badge.label} • {item.confidence}%
                            </span>
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ))}
            </>
          )}
        </section>
      </div>

      {showAuthGate && (
        <div className="auth-backdrop" role="dialog" aria-modal="true">
          <div className="auth-card">
            <p className="eyebrow">Secure your list</p>
            <h2>{profile ? 'Welcome back' : 'Create your quick PIN'}</h2>
            <p className="auth-subcopy">
              {profile
                ? `Enter your 4-digit PIN, ${profile.name}.`
                : 'Name your household and set a PIN to protect your list on this device.'}
            </p>
            {authError && <p className="error-text inline">{authError}</p>}

            {profile ? (
              <form className="auth-form" onSubmit={handleSignIn}>
                <input
                  className="text-input"
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="PIN"
                  value={pinInput}
                  onChange={(event) => setPinInput(event.target.value.replace(/[^0-9]/g, ''))}
                />
                <button className="primary full" type="submit" disabled={pinInput.length < 4}>
                  Unlock list
                </button>
              </form>
            ) : (
              <form className="auth-form" onSubmit={handleCreateAccount}>
                <input
                  className="text-input"
                  placeholder="Household name"
                  value={newName}
                  onChange={(event) => setNewName(event.target.value)}
                />
                <input
                  className="text-input"
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="4+ digit PIN"
                  value={newPin}
                  onChange={(event) => setNewPin(event.target.value.replace(/[^0-9]/g, ''))}
                />
                <input
                  className="text-input"
                  type="password"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  placeholder="Confirm PIN"
                  value={confirmPin}
                  onChange={(event) => setConfirmPin(event.target.value.replace(/[^0-9]/g, ''))}
                />
                <button className="primary full" type="submit" disabled={newPin.length < 4}>
                  Save PIN
                </button>
              </form>
            )}

            {profile && (
              <button className="ghost full" type="button" onClick={handleResetProfile}>
                Use different household
              </button>
            )}
          </div>
        </div>
      )}
    </>
  )
}

export default App
