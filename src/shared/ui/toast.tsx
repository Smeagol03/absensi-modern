import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';
import { toast as sonnerToast } from 'sonner';

const toastVariants = cva(
  'data-[swipe=move]:transition-none group relative pointer-events-auto flex w-full items-center justify-between space-x-4 overflow-hidden rounded-md border p-6 pr-6 shadow-lg transition-all',
  {
    variants: {
      variant: {
        default: 'border bg-white text-slate-950',
        destructive: 'destructive border bg-slate-950 text-slate-50',
      },
    },
    defaultVariants: {
      variant: 'default',
    },
  }
);

interface ToastProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: VariantProps<typeof toastVariants>['variant'];
  onOpenChange?: (open: boolean) => void;
}

const Toast = ({ className, variant, ...props }: ToastProps) => {
  return (
    <div className={toastVariants({ variant })} {...props} />
  );
};

const ToastAction = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    className={className}
    {...props}
  />
));
ToastAction.displayName = 'ToastAction';

const ToastClose = React.forwardRef<
  HTMLButtonElement,
  React.ButtonHTMLAttributes<HTMLButtonElement>
>(({ className, ...props }, ref) => (
  <button
    ref={ref}
    className={className}
    {...props}
  >
    ✕
  </button>
));
ToastClose.displayName = 'ToastClose';

const ToastTitle = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLHeadingElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={className} {...props} />
));
ToastTitle.displayName = 'ToastTitle';

const ToastDescription = React.forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, ...props }, ref) => (
  <div ref={ref} className={className} {...props} />
));
ToastDescription.displayName = 'ToastDescription';

const ToastProvider = ({ children }: { children: React.ReactNode }) => (
  <div>{children}</div>
);

const ToastViewport = ({ className }: { className?: string }) => (
  <div className={className} />
);

export {
  Toast,
  ToastAction,
  ToastClose,
  ToastTitle,
  ToastDescription,
  ToastProvider,
  ToastViewport,
  toastVariants,
};
