import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, AlertCircle, Info, X, Undo } from 'lucide-react';
import { Toast as ToastType } from '../hooks/useToast';
import { toastVariants, buttonVariants } from '../utils/animations';
import { useAnimationSettings } from '../hooks/useTheme';

interface ToastProps {
  toast: ToastType;
  onRemove: (id: string) => void;
}

const ToastIcon: React.FC<{ type: ToastType['type'] }> = ({ type }) => {
  const iconClass = "w-5 h-5";
  
  switch (type) {
    case 'success':
      return <CheckCircle className={`${iconClass} text-green-400`} />;
    case 'error':
      return <XCircle className={`${iconClass} text-red-400`} />;
    case 'warning':
      return <AlertCircle className={`${iconClass} text-yellow-400`} />;
    case 'info':
    default:
      return <Info className={`${iconClass} text-blue-400`} />;
  }
};

const getToastColors = (type: ToastType['type']) => {
  switch (type) {
    case 'success':
      return 'border-green-900/50 bg-green-900/20';
    case 'error':
      return 'border-red-900/50 bg-red-900/20';
    case 'warning':
      return 'border-yellow-900/50 bg-yellow-900/20';
    case 'info':
    default:
      return 'border-blue-900/50 bg-blue-900/20';
  }
};

export const Toast: React.FC<ToastProps> = ({ toast, onRemove }) => {
  const { settings } = useAnimationSettings();

  const handleRemove = () => {
    onRemove(toast.id);
  };

  const handleAction = () => {
    if (toast.action) {
      toast.action.onClick();
      onRemove(toast.id);
    }
  };

  return (
    <motion.div
      className={`
        relative max-w-md w-full pointer-events-auto
        glass-card p-4
        ${getToastColors(toast.type)}
      `}
      variants={toastVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      custom={settings}
      layout
    >
      <div className="flex items-start gap-3">
        <ToastIcon type={toast.type} />
        
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-100">
            {toast.message}
          </p>
          
          {toast.action && (
            <div className="mt-2">
              <motion.button
                onClick={handleAction}
                className="inline-flex items-center gap-1 text-sm font-medium
                           text-green-400 hover:text-green-300
                           transition-colors duration-180 rounded-lg px-2 py-1
                           hover:bg-green-900/20 backdrop-blur-sm"
                variants={buttonVariants}
                whileHover="hover"
                whileTap="tap"
                custom={settings}
              >
                <Undo className="w-4 h-4" />
                {toast.action.label}
              </motion.button>
            </div>
          )}
        </div>

        <motion.button
          onClick={handleRemove}
          className="flex-shrink-0 p-1 rounded-lg text-slate-400 hover:text-slate-200 
                     transition-colors duration-180
                     hover:bg-slate-800/50 backdrop-blur-sm"
          variants={buttonVariants}
          whileHover="hover"
          whileTap="tap"
          custom={settings}
        >
          <X className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};

interface ToastContainerProps {
  toasts: ToastType[];
  onRemove: (id: string) => void;
}

export const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onRemove }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 pointer-events-none">
      <AnimatePresence mode="popLayout">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            toast={toast}
            onRemove={onRemove}
          />
        ))}
      </AnimatePresence>
    </div>
  );
};