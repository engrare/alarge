import { default as React } from '../../../../node_modules/react';
export type StatusLedState = 'connected' | 'running' | 'warning' | 'error' | 'offline';
export type StatusLedSize = 'sm' | 'md' | 'lg';
export interface StatusLedProps {
    state: StatusLedState;
    label?: string;
    size?: StatusLedSize;
    /** Override pulsing animation (defaults to true for 'running' and 'connected'). */
    pulse?: boolean;
    className?: string;
}
export declare const StatusLed: React.FC<StatusLedProps>;
