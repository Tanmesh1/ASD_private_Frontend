import { motion } from 'motion/react';
import { Share2, MessageCircle, Copy, Check, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

export default function ShareSelection() {
  const [copied, setCopied] = useState(false);
  const catalogUrl = `${window.location.origin}/catalog`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(catalogUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleWhatsAppShare = () => {
    const message = `Check out our latest catalog! ${catalogUrl}`;
    const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleEmailShare = () => {
    const subject = 'Check out our latest catalog!';
    const body = `Hi,\n\nI thought you might be interested in our latest product catalog:\n\n${catalogUrl}\n\nBest regards,\nAtelier Team`;
    const emailUrl = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(emailUrl, '_blank');
  };

  return (
    <div className="pt-20 px-6 space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center space-y-4"
      >
        <div className="w-16 h-16 bg-primary rounded-2xl flex items-center justify-center mx-auto">
          <Share2 size={32} className="text-white" />
        </div>
        <h1 className="font-headline font-extrabold text-3xl text-on-surface">Share Your Catalog</h1>
        <p className="text-on-surface-variant max-w-sm mx-auto">
          Share your curated product catalog with customers and partners through various channels.
        </p>
      </motion.div>

      {/* Catalog Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-surface rounded-[2rem] p-6 border border-outline/10"
      >
        <h2 className="font-headline font-bold text-lg mb-4">Catalog Link</h2>
        <div className="flex items-center gap-3 p-4 bg-background rounded-xl">
          <ExternalLink size={20} className="text-primary flex-shrink-0" />
          <span className="text-on-surface font-mono text-sm flex-1 truncate">{catalogUrl}</span>
          <button
            onClick={handleCopyLink}
            className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark transition-colors text-sm font-medium"
          >
            {copied ? <Check size={16} /> : <Copy size={16} />}
            {copied ? 'Copied!' : 'Copy'}
          </button>
        </div>
      </motion.div>

      {/* Share Options */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        <h2 className="font-headline font-bold text-lg px-1">Share Options</h2>
        <div className="grid grid-cols-1 gap-4">
          <button
            onClick={handleWhatsAppShare}
            className="bg-green-500 hover:bg-green-600 text-white p-5 rounded-[1.5rem] flex items-center gap-4 transition-colors active:scale-95"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <MessageCircle size={24} />
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-lg">WhatsApp</h3>
              <p className="text-green-100 text-sm">Share directly with customers</p>
            </div>
          </button>

          <button
            onClick={handleEmailShare}
            className="bg-blue-500 hover:bg-blue-600 text-white p-5 rounded-[1.5rem] flex items-center gap-4 transition-colors active:scale-95"
          >
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
            </div>
            <div className="text-left flex-1">
              <h3 className="font-bold text-lg">Email</h3>
              <p className="text-blue-100 text-sm">Send via email</p>
            </div>
          </button>
        </div>
      </motion.div>

      {/* Back to Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-center"
      >
        <Link
          to="/dashboard"
          className="inline-flex items-center gap-2 text-primary font-semibold hover:underline"
        >
          ← Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
