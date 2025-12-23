import { Camera, Download, Plus } from 'lucide-react';

export function PageHeader() {
  return (
    <div className="flex items-center justify-between mb-6">
      <div className="flex items-center gap-4">
        <div className="p-2 bg-gray-100 rounded-lg">
          <Camera className="h-5 w-5 text-gray-700" />
        </div>
        <h1 className="text-2xl font-semibold text-gray-900">Rent Order</h1>
      </div>

      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 py-2 bg-black text-white rounded-lg hover:bg-gray-800 transition-colors font-medium text-sm">
          <Plus className="h-4 w-4" />
          Add Order
        </button>
        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium text-sm text-gray-700">
          <Download className="h-4 w-4" />
          Export
        </button>
      </div>
    </div>
  );
}
