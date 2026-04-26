import { useState } from 'react';
import { X, Coffee, Car, Home, Briefcase, ShoppingCart, Heart, Gift, Book, Smartphone, Zap, Droplet } from 'lucide-react';

interface NuevaCategoriaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (category: CategoryData) => void;
}

interface CategoryData {
  name: string;
  icon: string;
  type: 'ingreso' | 'gasto';
}

export default function NuevaCategoriaModal({
  isOpen,
  onClose,
  onSave
}: NuevaCategoriaModalProps) {
  const [categoryName, setCategoryName] = useState('');
  const [selectedIcon, setSelectedIcon] = useState('coffee');
  const [categoryType, setCategoryType] = useState<'ingreso' | 'gasto'>('gasto');

  const availableIcons = [
    { name: 'coffee', icon: Coffee },
    { name: 'car', icon: Car },
    { name: 'home', icon: Home },
    { name: 'briefcase', icon: Briefcase },
    { name: 'shoppingCart', icon: ShoppingCart },
    { name: 'heart', icon: Heart },
    { name: 'gift', icon: Gift },
    { name: 'book', icon: Book },
    { name: 'smartphone', icon: Smartphone },
    { name: 'zap', icon: Zap },
    { name: 'droplet', icon: Droplet }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!categoryName.trim()) {
      alert('Por favor ingresa un nombre para la categoría');
      return;
    }

    const newCategory: CategoryData = {
      name: categoryName,
      icon: selectedIcon,
      type: categoryType
    };

    onSave(newCategory);

    // Reset form
    setCategoryName('');
    setSelectedIcon('coffee');
    setCategoryType('gasto');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Bottom Sheet */}
      <div className="fixed inset-x-0 bottom-0 z-50 animate-slide-up">
        <div className="bg-white rounded-t-3xl shadow-2xl max-w-md mx-auto max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 sticky top-0 bg-white">
            <h2 className="text-[#292B8E]">
              Crear Nueva Categoría
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-[#292B8E]" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-6 py-6">
            {/* Category Name */}
            <div className="mb-6">
              <label htmlFor="categoryName" className="block text-[#292B8E] mb-2">
                Nombre de la categoría
              </label>
              <input
                id="categoryName"
                type="text"
                value={categoryName}
                onChange={(e) => setCategoryName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#292B8E] focus:border-transparent"
                placeholder="Ej. Gimnasio, Freelance, Regalos"
                required
              />
            </div>

            {/* Icon Selector */}
            <div className="mb-6">
              <label className="block text-[#292B8E] mb-3">
                Selecciona un ícono
              </label>
              <div className="grid grid-cols-4 gap-3">
                {availableIcons.map(({ name, icon: Icon }) => (
                  <button
                    key={name}
                    type="button"
                    onClick={() => setSelectedIcon(name)}
                    className={`aspect-square rounded-xl border-2 flex items-center justify-center transition-all ${
                      selectedIcon === name
                        ? 'border-[#292B8E] bg-[#292B8E]/10'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <Icon
                      className={`w-7 h-7 ${
                        selectedIcon === name ? 'text-[#292B8E]' : 'text-gray-500'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Type Selector */}
            <div className="mb-6">
              <label className="block text-[#292B8E] mb-3">
                Tipo de categoría
              </label>
              <div className="flex gap-4">
                <label className="flex-1">
                  <input
                    type="radio"
                    name="categoryType"
                    value="gasto"
                    checked={categoryType === 'gasto'}
                    onChange={(e) => setCategoryType(e.target.value as 'gasto')}
                    className="sr-only"
                  />
                  <div className={`p-4 rounded-xl border-2 text-center cursor-pointer transition-all ${
                    categoryType === 'gasto'
                      ? 'border-[#FF6F00] bg-[#FF6F00]/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                      categoryType === 'gasto' ? 'bg-[#FF6F00]' : 'bg-gray-300'
                    }`}>
                      <span className="text-white text-xl">−</span>
                    </div>
                    <p className={`${
                      categoryType === 'gasto' ? 'text-[#FF6F00]' : 'text-gray-600'
                    }`}>
                      Gasto
                    </p>
                  </div>
                </label>

                <label className="flex-1">
                  <input
                    type="radio"
                    name="categoryType"
                    value="ingreso"
                    checked={categoryType === 'ingreso'}
                    onChange={(e) => setCategoryType(e.target.value as 'ingreso')}
                    className="sr-only"
                  />
                  <div className={`p-4 rounded-xl border-2 text-center cursor-pointer transition-all ${
                    categoryType === 'ingreso'
                      ? 'border-[#44BB74] bg-[#44BB74]/10'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}>
                    <div className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center ${
                      categoryType === 'ingreso' ? 'bg-[#44BB74]' : 'bg-gray-300'
                    }`}>
                      <span className="text-white text-xl">+</span>
                    </div>
                    <p className={`${
                      categoryType === 'ingreso' ? 'text-[#44BB74]' : 'text-gray-600'
                    }`}>
                      Ingreso
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* Save Button */}
            <button
              type="submit"
              className="w-full py-4 rounded-xl bg-[#292B8E] text-white transition-opacity hover:opacity-90"
            >
              Guardar Categoría
            </button>
          </form>
        </div>
      </div>
    </>
  );
}
