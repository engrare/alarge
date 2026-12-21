import { default as React } from '../../../../node_modules/react';
export type ModalSize = 'sm' | 'md' | 'lg';
export interface ModalProps {
    open: boolean;
    onClose: () => void;
    title: React.ReactNode;
    footer?: React.ReactNode;
    size?: ModalSize;
    /** Close modal when clicking the backdrop overlay. Defaults to true. */
    closeOnBackdrop?: boolean;
    children?: React.ReactNode;
    className?: string;
}
export declare const Modal: React.FC<ModalProps>;
