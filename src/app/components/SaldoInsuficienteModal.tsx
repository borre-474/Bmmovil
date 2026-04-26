import { AlertTriangle } from 'lucide-react';

interface SaldoInsuficienteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdjustAmount: () => void;
  currentBalance: number;
  attemptedAmount: number;
}

export default function SaldoInsuficienteModal({
  isOpen,
  onClose,
  onAdjustAmount,
  currentBalance,
  attemptedAmount
}: SaldoInsuficienteModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        {/* Dialog */}
        <div
          className="bg-white rounded-2xl shadow-2xl max-w-sm w-full p-6 animate-scale-in"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Icon */}
          <div className="flex justify-center mb-4">
            <div className="w-20 h-20 rounded-full bg-[#FFD900]/20 flex items-center justify-center">
              <AlertTriangle className="w-12 h-12 text-[#FF6F00]" />
            </div>
          </div>

          {/* Title */}
          <h2 className="text-center text-[#292B8E] mb-2">
            Saldo Insuficiente
          </h2>

          {/* Message */}
          <p className="text-center text-gray-600 mb-6">
            El monto del gasto supera el saldo disponible en esta cuenta.
          </p>

          {/* Details */}
          <div className="bg-[#F8F9FA] rounded-xl p-4 mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm text-gray-600">Saldo actual:</span>
              <span className="text-[#292B8E]">
                Bs. {currentBalance.toFixed(2)}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Monto ingresado:</span>
              <span className="text-[#FF6F00]">
                Bs. {attemptedAmount.toFixed(2)}
              </span>
            </div>
            <div className="border-t border-gray-300 mt-2 pt-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Excedente:</span>
                <span className="text-[#FF6F00]">
                  Bs. {(attemptedAmount - currentBalance).toFixed(2)}
                </span>
              </div>
            </div>
          </div>

          {/* Buttons */}
          <div className="space-y-3">
            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl bg-[#FF6F00] text-white transition-opacity hover:opacity-90"
            >
              Entendido
            </button>
            <button
              onClick={onAdjustAmount}
              className="w-full py-3 text-[#292B8E] transition-opacity hover:opacity-70"
            >
              Ajustar monto
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
