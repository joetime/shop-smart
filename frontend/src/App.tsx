import { useState } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { GroceryList } from './components/GroceryList';
import { AuthModal } from './components/AuthModal';
import { ErrorToast } from './components/ErrorToast';
import { useGroceryList } from './hooks/useGroceryList';
import { useAuth } from './hooks/useAuth';
import { useScanner } from './hooks/useScanner';

function App() {
  const [showAuthModal, setShowAuthModal] = useState(false);
  
  const {
    groupedItems,
    stats,
    addItems,
    toggleItem,
    removeItem,
    clearAll,
    clearChecked,
  } = useGroceryList();

  const { user, login, register, logout } = useAuth();
  const { isScanning, error, scan, clearError } = useScanner();

  const handleImageSelected = async (file: File) => {
    try {
      const items = await scan(file);
      addItems(items);
    } catch {
      // Error is handled by the scanner hook
    }
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all items?')) {
      clearAll();
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Header */}
      <Header
        user={user}
        onLogout={logout}
        onLoginClick={() => setShowAuthModal(true)}
        stats={stats}
      />

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto hide-scrollbar safe-area-bottom">
        {/* Upload Section */}
        <ImageUploader
          onImageSelected={handleImageSelected}
          isScanning={isScanning}
        />

        {/* Grocery List */}
        <GroceryList
          groupedItems={groupedItems}
          onToggleItem={toggleItem}
          onRemoveItem={removeItem}
          onClearAll={handleClearAll}
          onClearChecked={clearChecked}
          stats={stats}
        />

        {/* Empty State */}
        {stats.total === 0 && !isScanning && (
          <div className="px-4 py-8 text-center">
            <div className="text-6xl mb-4">📝</div>
            <h3 className="text-lg font-medium text-gray-700 mb-2">
              No items yet
            </h3>
            <p className="text-sm text-gray-500 max-w-xs mx-auto">
              Take a photo or upload an image of your handwritten grocery list to get started
            </p>
          </div>
        )}
      </main>

      {/* Auth Modal */}
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onLogin={login}
        onRegister={register}
      />

      {/* Error Toast */}
      {error && <ErrorToast message={error} onClose={clearError} />}
    </div>
  );
}

export default App;
