import { default as React } from '../../../../node_modules/react';
export type BadgeVariant = 'neutral' | 'accent' | 'success' | 'warning' | 'danger' | 'info';
export interface BadgeProps {
    variant?: BadgeVariant;
    children: React.ReactNode;
    className?: string;
}
export declare const Badge: React.FC<BadgeProps>;
