export function OrderStats() {
  return (
    <div className="flex items-center justify-between mb-6 bg-white p-4 rounded-lg border border-gray-200">
      <div className="flex items-center gap-8">
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-white border border-gray-300 rounded-lg font-medium text-sm text-gray-700 hover:bg-gray-50 transition-colors">
            Card view
          </button>
          <button className="px-4 py-2 text-sm text-gray-600 hover:bg-gray-50 rounded-lg transition-colors">
            Calendar
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-2xl font-semibold text-gray-900">10</span>
        <span className="text-sm text-gray-600">Total orders</span>
        <button className="ml-4 px-4 py-2 bg-yellow-400 text-gray-900 rounded-lg font-medium text-sm hover:bg-yellow-500 transition-colors">
          ✨ Upgrade
        </button>
      </div>
    </div>
  );
}

