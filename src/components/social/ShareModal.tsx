import { Modal } from '../ui/Modal';
import { Linkedin, Facebook, Twitter, Mail, Link as LinkIcon } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { useState } from 'react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
}

export function ShareModal({ isOpen, onClose, title, description }: ShareModalProps) {
  const location = useLocation();
  const [copied, setCopied] = useState(false);
  const currentUrl = window.location.origin + location.pathname;

  const shareButtons = [
    {
      name: 'LinkedIn',
      icon: Linkedin,
      color: 'bg-[#0077b5]/10 text-[#0077b5] hover:bg-[#0077b5]/20',
      onClick: () => {
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(currentUrl)}${
            title ? `&title=${encodeURIComponent(title)}` : ''
          }${description ? `&summary=${encodeURIComponent(description)}` : ''}`,
          '_blank'
        );
      }
    },
    {
      name: 'Facebook',
      icon: Facebook,
      color: 'bg-[#1877f2]/10 text-[#1877f2] hover:bg-[#1877f2]/20',
      onClick: () => {
        window.open(
          `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`,
          '_blank'
        );
      }
    },
    {
      name: 'Twitter',
      icon: Twitter,
      color: 'bg-[#1da1f2]/10 text-[#1da1f2] hover:bg-[#1da1f2]/20',
      onClick: () => {
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(currentUrl)}${
            title ? `&text=${encodeURIComponent(title)}` : ''
          }`,
          '_blank'
        );
      }
    },
    {
      name: 'E-mail',
      icon: Mail,
      color: 'bg-gold-400/10 text-gold-400 hover:bg-gold-400/20',
      onClick: () => {
        window.location.href = `mailto:?subject=Bekijk deze auto op EliteLease&body=${encodeURIComponent(
          `${title ? title + '\n\n' : ''}${description ? description + '\n\n' : ''}${currentUrl}`
        )}`;
      }
    }
  ];

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Deel deze advertentie">
      <div className="space-y-6">
        <div className="grid grid-cols-2 gap-4">
          {shareButtons.map((button) => (
            <button
              key={button.name}
              onClick={button.onClick}
              className={`flex items-center justify-center gap-2 p-3 rounded-lg transition-colors ${button.color}`}
            >
              <button.icon className="w-5 h-5" />
              {button.name}
            </button>
          ))}
        </div>

        <div className="relative mt-4">
          <div className="flex items-center gap-2 p-3 rounded-lg bg-dark-800/50 text-gray-300">
            <input
              type="text"
              value={currentUrl}
              readOnly
              className="flex-1 bg-transparent outline-none"
            />
            <button
              onClick={copyToClipboard}
              className="flex items-center gap-2 px-3 py-1 rounded-md bg-gold-400/10 text-gold-400 hover:bg-gold-400/20 transition-colors"
            >
              <LinkIcon className="w-4 h-4" />
              {copied ? 'Gekopieerd!' : 'Kopieer'}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}