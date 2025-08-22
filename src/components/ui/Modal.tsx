import { type ReactNode } from 'react';
import { X } from 'lucide-react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, title, children }: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0 text-white">
        <div className="fixed inset-0 bg-dark-900/90 backdrop-blur-sm transition-opacity" onClick={onClose} />
        
        <div className="relative transform overflow-hidden rounded-lg bg-dark-900/95 border border-gold-500/10 backdrop-blur-sm px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6 animate-in fade-in duration-200">
          <div className="absolute right-0 top-0 hidden pr-4 pt-4 sm:block">
            <button
              type="button"
              className="rounded-full p-1 text-gray-400 hover:text-gold-400 hover:bg-gold-400/10 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-500"
              onClick={onClose}
            >
              <X className="h-6 w-6" />
            </button>
          </div>
          
          <div className="mt-3 text-center sm:text-left">
            <h3 className="text-lg font-semibold leading-6 text-gold-400 mb-4">
              {title}
            </h3>
            <div className="text-gray-300 space-y-4">{children}</div>
          </div>
        </div>
      </div>
    </div>
  );
}