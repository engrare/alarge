import { default as React } from '../../../../node_modules/react';
import { StatusLedState } from './StatusLed';
export type AlargeTheme = 'light' | 'dark';
export interface HeaderProps {
    /** Program badge identifier (e.g., "DAMLA", "OTR", "KOLTUK"). */
    program: string;
    /** Optional device/connection LED state. */
    status?: StatusLedState;
    /** Optional label for the status LED. */
    statusLabel?: string;
    /** Optional right-side slot (actions, user info, etc.). */
    rightSlot?: React.ReactNode;
    /** Show built-in light/dark theme toggle button. Defaults to true. */
    showThemeToggle?: boolean;
    /** Controlled theme value. If omitted, manages `data-theme` on `document.documentElement`. */
    theme?: AlargeTheme;
    /** Callback when the user toggles theme. */
    onThemeChange?: (next: AlargeTheme) => void;
    className?: string;
}
export declare const Header: React.FC<HeaderProps>;
