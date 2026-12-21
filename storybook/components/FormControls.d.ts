import { default as React } from '../../../../node_modules/react';
export interface FormFieldProps {
    label?: string;
    htmlFor?: string;
    required?: boolean;
    hint?: string;
    error?: string;
    className?: string;
    children: React.ReactNode;
}
export declare const FormField: React.FC<FormFieldProps>;
export interface TextInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    hasError?: boolean;
}
export declare const TextInput: React.ForwardRefExoticComponent<TextInputProps & React.RefAttributes<HTMLInputElement>>;
export interface SelectOption {
    value: string;
    label: string;
    disabled?: boolean;
}
export interface SelectInputProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    options?: SelectOption[];
    hasError?: boolean;
}
export declare const SelectInput: React.ForwardRefExoticComponent<SelectInputProps & React.RefAttributes<HTMLSelectElement>>;
export interface ToggleSwitchProps {
    checked: boolean;
    onChange: (checked: boolean) => void;
    label?: string;
    disabled?: boolean;
    id?: string;
    className?: string;
}
export declare const ToggleSwitch: React.FC<ToggleSwitchProps>;
