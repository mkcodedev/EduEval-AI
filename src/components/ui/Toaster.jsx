import React from 'react';
import { useToast } from '../../contexts/ToastContext';
import Icon from '../AppIcon';
import { cn } from '../../utils/cn';

const typeStyles = {
  success: {
    icon: 'CheckCircle2',
    container: 'bg-success text-success-foreground',
  },
  error: {
    icon: 'AlertTriangle',
    container: 'bg-error text-error-foreground',
  },
  info: {
    icon: 'Info',
    container: 'bg-primary text-primary-foreground',
  },
};

const Toaster = () => {
  const { toasts, remove } = useToast();

  if (!toasts?.length) return null;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[200] space-y-2 w-[90%] max-w-md">
      {toasts.map((t) => {
        const styles = typeStyles[t.type] || typeStyles.success;
        return (
          <div key={t.id} className={cn('shadow-lg rounded-md px-4 py-3 flex items-center gap-3', styles.container)}>
            <Icon name={styles.icon} size={18} />
            <div className="text-sm font-medium flex-1">{t.message}</div>
            <button onClick={() => remove(t.id)} aria-label="Dismiss" className="opacity-80 hover:opacity-100">
              <Icon name="X" size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default Toaster;
