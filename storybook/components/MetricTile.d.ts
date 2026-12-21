import { default as React } from '../../../../node_modules/react';
export type MetricTileStatus = 'default' | 'accent' | 'ok' | 'warn' | 'error' | 'info';
export interface MetricTileProps {
    label: string;
    value: string | number;
    unit?: string;
    subtitle?: React.ReactNode;
    setpoint?: string | number;
    status?: MetricTileStatus;
    className?: string;
}
export declare const MetricTile: React.FC<MetricTileProps>;
