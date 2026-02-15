import { useState, useEffect } from 'react';

export type ToastProps = {
  title?: string;
  description?: string;
  action?: any;
  variant?: 'default' | 'destructive';
}[];

function useToast() {
  const [toasts, setToasts] = useState<ToastProps>([]);

  useEffect(() => {
    const toastTimeout = setTimeout(() => {
      setToasts([]);
    }, 3000);

    return () => clearTimeout(toastTimeout);
  }, [toasts]);

  const toast = ({ ...props }: any) => {
    setToasts((prev) => [...prev, props]);

    setTimeout(() => {
      setToasts((prev) => prev.slice(1));
    }, 3000);
  };

  return { toast, toasts };
}

export { useToast };
