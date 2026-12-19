import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';
import { useApp } from '../context/AppContext.jsx';

export default function Toast({ show, onClose, children }) {
  const { t } = useApp();
  useEffect(() => {
    if (!show) return undefined;
    const id = window.setTimeout(onClose, 7000);
    return () => window.clearTimeout(id);
  }, [show, onClose]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="glass fixed inset-x-4 bottom-6 z-[60] mx-auto flex max-w-md items-start gap-3 p-4 text-sm text-ink"
        >
          <Info size={20} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
          <p className="flex-1 leading-relaxed">{children}</p>
          <button type="button" onClick={onClose} aria-label={t.ui.dismiss} className="rounded-full p-1 hover:bg-accent/15">
            <X size={16} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
