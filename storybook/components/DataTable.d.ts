import { default as React } from '../../../../node_modules/react';
export interface DataTableColumn<T> {
    key: string;
    header: string;
    align?: 'left' | 'center' | 'right';
    sortable?: boolean;
    /** Custom cell renderer. Defaults to displaying `row[key]`. */
    render?: (row: T) => React.ReactNode;
    /** Custom sort value extractor. Defaults to `row[key]`. */
    sortValue?: (row: T) => string | number | boolean | null | undefined;
}
export interface DataTableProps<T extends object> {
    columns: DataTableColumn<T>[];
    data: T[];
    /** Extract a unique React key for each row. */
    rowKey: (row: T, index: number) => string | number;
    /** Show built-in search/filter input above the table. */
    searchable?: boolean;
    searchPlaceholder?: string;
    /** Optional custom search matcher; otherwise searches primitive row values. */
    filterFn?: (row: T, query: string) => boolean;
    emptyMessage?: string;
    onRowClick?: (row: T) => void;
    className?: string;
}
export declare function DataTable<T extends object>({ columns, data, rowKey, searchable, searchPlaceholder, filterFn, emptyMessage, onRowClick, className, }: DataTableProps<T>): React.JSX.Element;
