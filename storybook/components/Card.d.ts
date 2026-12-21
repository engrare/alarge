import { default as React } from '../../../../node_modules/react';
export interface CardProps {
    title?: React.ReactNode;
    subtitle?: React.ReactNode;
    actions?: React.ReactNode;
    /** Remove default body padding (useful for tables/charts). */
    flush?: boolean;
    /** Enable hover lift/border highlight. */
    interactive?: boolean;
    onClick?: () => void;
    className?: string;
    children?: React.ReactNode;
}
export declare const Card: React.FC<CardProps>;
