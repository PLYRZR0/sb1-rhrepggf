import { Modal } from './Modal';
import { Button } from './Button';

interface DeleteConfirmationProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

export function DeleteConfirmation({
  isOpen,
  onClose,
  onConfirm,
  title,
  message
}: DeleteConfirmationProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={title}>
      <p className="text-sm text-gray-400 mb-8">{message}</p>
      <div className="flex justify-end gap-3">
        <Button
          variant="primary"
          onClick={onConfirm}
          className="!from-red-600 !to-red-500 hover:!from-red-500 hover:!to-red-400"
        >
          Verwijderen
        </Button>
        <Button variant="secondary" onClick={onClose}>
          Annuleren
        </Button>
      </div>
    </Modal>
  );
}