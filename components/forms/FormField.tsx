"use client";

import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";


type Field = {
  name: string;
  label: string;
  type: "text" | "date" | "textarea" | "select" | "file";
  options?: string[];
};

type Props = {
  field: Field;
};

export default function FormField({ field }: Props) {
  switch (field.type) {
    case "text":
      return (
        <Input
          label={field.label}
          placeholder={field.label}
        />
      );

    case "date":
      return (
        <Input
          label={field.label}
          type="date"
        />
      );

    case "textarea":
      return (
        <Textarea
          label={field.label}
          placeholder={field.label}
        />
      );

    case "select":
      return (
        <Select
          label={field.label}
          options={field.options ?? []}
        />
      );

    

    default:
      return null;
  }
}