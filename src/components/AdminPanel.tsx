import React, { useState } from 'react';
import { MachineModel, MachineCategory } from '../types';
import {
  X,
  Plus,
  Trash2,
  Save,
  Video,
  Image as ImageIcon,
  Lock,
  CheckCircle2,
  Edit3
} from 'lucide-react';

interface AdminPanelProps {
  isOpen: boolean;
  products: MachineModel[];
  onClose: () => void;
  onSaveProduct: (updatedProduct: MachineModel) => void;
}

const CATEGORIES: MachineCategory[] = [
  'Carbide Circular Saw',
  'Bandsaw-Horizontal',
  'Bandsaw-Vertical',
  'Indore Saws & Tools',
  'Trading'
];

export const AdminPanel: React.FC<AdminPanelProps> = ({
  isOpen,
  products,
  onClose,
  onSaveProduct
}) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('admin');
  const [password, setPassword] = useState<string>('admin123');
  const [authError, setAuthError] = useState<string>('');

  const [editingProduct, setEditingProduct] = useState<MachineModel>(products[0]);
  const [newImageUrl, setNewImageUrl] = useState<string>('');
  const [savedNotice, setSavedNotice] = useState<boolean>(false);

  if (!isOpen) return null;

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() === 'admin' && password.trim() === 'admin123') {
      setIsAuthenticated(true);
      setAuthError('');
    } else {
      setAuthError('Invalid credentials. Use admin / admin123.');
    }
  };

  const handleSelectProductToEdit = (prod: MachineModel) => {
    setEditingProduct({
      ...prod,
      images: prod.images?.length ? [...prod.images] : [prod.image]
    });
    setSavedNotice(false);
  };

  const handleCreateNewProduct = () => {
    const newId = `itl-custom-${Date.now()}`;
    setEditingProduct({
      id: newId,
      modelCode: 'ITL-NEW-MODEL',
      name: 'New Industrial Sawing System',
      category: 'Carbide Circular Saw',
      automation: 'NC / CNC High-Speed',
      minCapacityMm: 40,
      maxCapacityMm: 200,
      capacityLabel: 'Ø 40 mm – 200 mm Capacity',
      bladeSpeedMpm: '60 – 180 m/min',
      mainMotorKw: '11.0 kW AC Servo',
      cuttingAccuracy: '± 0.05 mm',
      weightKg: '2,800 kg',
      priceInr: 1500000,
      priceFormatted: '₹15,00,000',
      rating: 5.0,
      reviewCount: 12,
      leadTime: '2–3 Weeks Ex-Works Indore',
      warranty: '12 Months On-Site Warranty',
      image: '/assets/itl/prod-carbide-circular.png',
      images: ['/assets/itl/prod-carbide-circular.png'],
      galleryImages: [
        {
          url: '/assets/itl/prod-carbide-circular.png',
          caption: 'Main Studio View'
        }
      ],
      videoUrl: 'https://www.youtube.com/watch?v=Ydtl5oV4yxY',
      summary: 'High-precision industrial sawing machine engineered for continuous production.',
      detailedDescription:
        'Custom-engineered at ITL Industries Ltd., Indore under ISO 9001:2015 standards.',
      composition: 'Heavy Cast Saw Head + Linear Roller Guideways + AC Servo Feed',
      dosageForm: 'Enclosed CNC Sawing System',
      packaging: 'Export-Grade Steel Skid & VCI Protection',
      therapeuticUse: 'High-Volume Billet & Bar Production Cutting',
      usageIndications: [
        'High-speed production cutting of carbon, alloy, and stainless steel bars'
      ],
      packagingDetails: [
        { label: 'Standard Delivery', value: 'Complete Machine + Coolant System' }
      ],
      applications: ['Automotive Forging', 'Steel Service Centers'],
      keyFeatures: ['Linear Motion Guideways', 'Touchscreen PLC HMI'],
      specifications: [
        { parameter: 'Cutting Capacity', value: 'Ø 40 mm – 200 mm' },
        { parameter: 'Spindle Motor', value: '11.0 kW VFD' }
      ],
      schematicType: 'circular-saw'
    });
  };

  const handleAddImage = () => {
    if (!newImageUrl.trim()) return;
    const updatedImages = [...(editingProduct.images || []), newImageUrl.trim()];
    setEditingProduct({
      ...editingProduct,
      image: updatedImages[0],
      images: updatedImages,
      galleryImages: updatedImages.map((url, idx) => ({
        url,
        caption: `${editingProduct.name} — View ${idx + 1}`
      }))
    });
    setNewImageUrl('');
  };

  const handleRemoveImage = (index: number) => {
    const updatedImages = (editingProduct.images || []).filter((_, i) => i !== index);
    const fallback = updatedImages.length
      ? updatedImages
      : ['/assets/itl/prod-carbide-circular.png'];
    setEditingProduct({
      ...editingProduct,
      image: fallback[0],
      images: fallback,
      galleryImages: fallback.map((url, idx) => ({
        url,
        caption: `${editingProduct.name} — View ${idx + 1}`
      }))
    });
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveProduct(editingProduct);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Product Catalog Admin Panel"
    >
      <div className="bg-white rounded-3xl border border-slate-200 max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="px-6 py-4 bg-[#0A2540] text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <Edit3 className="w-4 h-4 text-[#38bdf8]" />
            <h2 className="text-sm font-bold font-display">
              Product Catalog Admin Panel (Multi-Image & Video Manager)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {!isAuthenticated ? (
          <form onSubmit={handleLogin} className="p-8 max-w-sm mx-auto space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#ebf5ff] text-[#0066B3] flex items-center justify-center mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-center text-slate-900 font-display">
              Admin Sign In
            </h3>
            {authError && (
              <div className="p-3 rounded-xl bg-red-50 text-red-700 text-xs">
                {authError}
              </div>
            )}
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
              />
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-[#0066B3] hover:bg-[#00529B] text-white text-xs font-semibold rounded-xl cursor-pointer"
            >
              Sign In to Admin Panel
            </button>
          </form>
        ) : (
          <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-slate-200">
            {/* Left Sidebar: Product List */}
            <div className="lg:col-span-4 p-5 bg-slate-50 space-y-3 overflow-y-auto">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono-tech font-bold text-slate-500 uppercase">
                  Products ({products.length})
                </span>
                <button
                  type="button"
                  onClick={handleCreateNewProduct}
                  className="px-3 py-1.5 bg-[#0066B3] hover:bg-[#00529B] text-white text-xs font-semibold rounded-lg inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add New</span>
                </button>
              </div>

              <div className="space-y-2">
                {products.map((prod) => {
                  const active = prod.id === editingProduct.id;
                  return (
                    <button
                      key={prod.id}
                      type="button"
                      onClick={() => handleSelectProductToEdit(prod)}
                      className={`w-full text-left p-3 rounded-2xl border transition-all cursor-pointer flex items-center gap-3 ${
                        active
                          ? 'bg-white border-[#0066B3] shadow-xs'
                          : 'bg-white/70 border-slate-200 hover:bg-white'
                      }`}
                    >
                      <img
                        src={prod.image}
                        alt={prod.name}
                        className="w-10 h-10 object-contain rounded-lg border border-slate-200 bg-white p-1 shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {prod.modelCode}
                        </div>
                        <div className="text-[11px] text-slate-500 truncate">
                          {prod.name}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right Editor: Multiple Images, Video URL & Highlights */}
            <form
              onSubmit={handleSaveSubmit}
              className="lg:col-span-8 p-6 space-y-5 overflow-y-auto"
            >
              <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                <div>
                  <h3 className="text-base font-bold text-slate-900 font-display">
                    Edit Product: {editingProduct.modelCode}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Manage multiple gallery images, video URL, and product highlights.
                  </p>
                </div>

                {savedNotice && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00529B] bg-[#ebf5ff] px-3 py-1.5 rounded-xl border border-[#93c5fd]">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Saved Successfully</span>
                  </span>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Model Code
                  </label>
                  <input
                    type="text"
                    value={editingProduct.modelCode}
                    onChange={(e) =>
                      setEditingProduct({ ...editingProduct, modelCode: e.target.value })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    value={editingProduct.category}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        category: e.target.value as MachineCategory
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  value={editingProduct.name}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, name: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              {/* Video URL Field */}
              <div>
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 mb-1">
                  <Video className="w-3.5 h-3.5 text-[#0066B3]" />
                  <span>Embedded Video URL (YouTube Link or MP4 URL — Optional)</span>
                </label>
                <input
                  type="url"
                  value={editingProduct.videoUrl || ''}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, videoUrl: e.target.value })
                  }
                  placeholder="https://www.youtube.com/watch?v=Ydtl5oV4yxY"
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              {/* Multiple Images Manager */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                <label className="flex items-center gap-1.5 text-xs font-semibold text-slate-800">
                  <ImageIcon className="w-3.5 h-3.5 text-[#0066B3]" />
                  <span>Product Gallery Images ({(editingProduct.images || []).length})</span>
                </label>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newImageUrl}
                    onChange={(e) => setNewImageUrl(e.target.value)}
                    placeholder="Paste image URL (e.g. /assets/itl/prod-cnc-75.jpg)"
                    className="flex-1 px-3.5 py-2 text-xs bg-white border border-slate-300 rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={handleAddImage}
                    className="px-4 py-2 bg-[#0A2540] text-white text-xs font-semibold rounded-xl cursor-pointer"
                  >
                    Add Image
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  {(editingProduct.images || [editingProduct.image]).map((imgUrl, idx) => (
                    <div
                      key={`${imgUrl}-${idx}`}
                      className="relative group rounded-xl border border-slate-200 bg-white p-2 flex flex-col items-center"
                    >
                      <img
                        src={imgUrl}
                        alt={`Gallery ${idx + 1}`}
                        className="h-16 w-auto object-contain"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveImage(idx)}
                        className="mt-1.5 text-[11px] text-red-600 hover:underline inline-flex items-center gap-1 cursor-pointer"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Remove</span>
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Key Highlights Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Composition / Core Architecture
                  </label>
                  <input
                    type="text"
                    value={editingProduct.composition}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        composition: e.target.value
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Packaging Info
                  </label>
                  <input
                    type="text"
                    value={editingProduct.packaging}
                    onChange={(e) =>
                      setEditingProduct({
                        ...editingProduct,
                        packaging: e.target.value
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Short Overview
                </label>
                <textarea
                  rows={2}
                  value={editingProduct.summary}
                  onChange={(e) =>
                    setEditingProduct({ ...editingProduct, summary: e.target.value })
                  }
                  className="w-full px-3.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 rounded-xl border border-slate-300 text-xs font-semibold text-slate-700 cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#0066B3] hover:bg-[#00529B] text-white text-xs font-semibold inline-flex items-center gap-2 cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  <span>Save Product Changes</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};
