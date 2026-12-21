import { default as React } from '../../../../node_modules/react';
import { BadgeVariant } from './Badge';
export interface SidebarNavItem {
    id: string;
    label: string;
    icon?: React.ReactNode;
    badge?: string | number;
    badgeVariant?: BadgeVariant;
    disabled?: boolean;
}
export interface SidebarProps {
    items: SidebarNavItem[];
    activeId: string;
    onSelect: (id: string) => void;
    collapsed?: boolean;
    onToggleCollapse?: () => void;
    ariaLabel?: string;
    className?: string;
}
export declare const Sidebar: React.FC<SidebarProps>;
