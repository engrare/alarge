import { default as React } from '../../../../node_modules/react';
export type AlargeLogoSize = 'sm' | 'md' | 'lg';
export interface AlargeLogoProps {
    /** Visual size preset. Defaults to 'md'. */
    size?: AlargeLogoSize;
    /** Show the ALARGE text wordmark next to the geometric emblem. */
    showWordmark?: boolean;
    /** Optional class name. */
    className?: string;
}
/**
 * Geometric Alarge brand mark + wordmark.
 * Uses CSS custom properties (`--accent`, `--ink`) with zero hard-coded colors.
 */
export declare const AlargeLogo: React.FC<AlargeLogoProps>;
