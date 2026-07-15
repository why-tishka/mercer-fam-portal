export type FieldType =
  | "text"
  | "textarea"
  | "date"
  | "select";

export interface FormField {
  name: string;
  label: string;
  type: FieldType;

  placeholder?: string;
  required?: boolean;
  minLength?: number;

  options?: string[];
}