'use client';

export default function SettingsPage() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      {/* Theme Toggle */}
      <div className="mb-6">
        <label className="flex items-center space-x-4">
          <span className="text-lg">Dark Mode</span>
          <input type="checkbox" className="toggle toggle-lg" />
        </label>
      </div>

      {/* Favorites management */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Favorites</h2>
        <button className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">
          Clear All Favorites
        </button>
      </div>

      {/* Account actions */}
      <div className="border-t pt-4">
        <button className="text-red-500 hover:underline">Delete Account</button>
      </div>
    </div>
  );
}
