import './Header.css'

function Header({ user, onLogout, onClearList, hasItems }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <h1 className="header-title">Grocery Scanner</h1>
        </div>
        <div className="header-right">
          {hasItems && (
            <button className="header-button clear-button" onClick={onClearList}>
              Clear
            </button>
          )}
          <div className="user-menu">
            <span className="user-name">{user.name || user.email}</span>
            <button className="header-button logout-button" onClick={onLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Header
