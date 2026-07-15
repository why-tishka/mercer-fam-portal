"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { AnimatePresence, motion } from "framer-motion";
import { toast } from "sonner";
import { useModal } from "@/components/modal/context";

import Input from "@/components/ui/Input";
import Textarea from "@/components/ui/Textarea";
import Select from "@/components/ui/Select";
import Button from "@/components/ui/Button";

import { FormField } from "@/types/form";

type FormValues = Record<string, any>;

type Props = {
  formType: string;
  fields: FormField[];
};

export default function FormRenderer({
  formType,
  fields,
}: Props) {
  const { close } = useModal();

  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
    reset,
  } = useForm<FormValues>();

  /* ---------- Загрузка черновика ---------- */

  useEffect(() => {
    const draft = localStorage.getItem(`draft-${formType}`);

    if (!draft) return;

    try {
      const data = JSON.parse(draft);

      Object.entries(data).forEach(([key, value]) => {
        setValue(key, value);
      });
    } catch {}
  }, [formType, setValue]);

  /* ---------- Автосохранение ---------- */

  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem(
        `draft-${formType}`,
        JSON.stringify(value)
      );
    });

    return () => subscription.unsubscribe();
  }, [watch, formType]);

  /* ---------- Отправка ---------- */

  async function onSubmit(data: FormValues) {
    if (loading) return;

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("formType", formType);

      Object.entries(data).forEach(([key, value]) => {
        formData.append(key, String(value ?? ""));
      });

      const response = await fetch("/api/forms", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error();
      }

      setSuccess(true);

      reset();

      localStorage.removeItem(`draft-${formType}`);

      setTimeout(() => {
        close();
        setSuccess(false);
      }, 2500);

    } catch {
      toast.error("Ошибка отправки.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <AnimatePresence mode="wait">
  {success ? (

<motion.div
initial={{
opacity:0,
scale:.9
}}

animate={{
opacity:1,
scale:1
}}

className="
flex
min-h-[300px]
flex-col
items-center
justify-center
text-center
"
>

<div
className="
mb-6
text-5xl
text-red-400
"
>
✓
</div>


<h2
className="
text-2xl
font-bold
text-white
"
>
Заявка отправлена
</h2>


<p
className="
mt-3
text-gray-400
"
>
Спасибо! Администрация рассмотрит её в ближайшее время.
</p>


</motion.div>


) : (
<form
  onSubmit={handleSubmit(onSubmit)}
  className="space-y-7"
>
      {fields.map((field, index) => {
        const animation = {
          initial: {
            opacity: 0,
            y: 20,
          },
          animate: {
            opacity: 1,
            y: 0,
          },
          transition: {
            delay: index * 0.07,
            duration: 0.35,
          },
        };

        switch (field.type) {
          case "text":
          case "date":
            return (
              <motion.div
                key={field.name}
                {...animation}
              >
                <Input
                  type={field.type}
                  label={field.label}
                  placeholder={field.placeholder}
                  error={errors[field.name]?.message as string}
                  {...register(field.name, {
                    required: field.required
                      ? "Поле обязательно."
                      : false,
                    minLength: field.minLength
                      ? {
                          value: field.minLength,
                          message: `Минимум ${field.minLength} символов.`,
                        }
                      : undefined,
                  })}
                />
              </motion.div>
            );

          case "textarea":
            return (
              <motion.div
                key={field.name}
                {...animation}
              >
                <Textarea
                  label={field.label}
                  placeholder={field.placeholder}
                  error={errors[field.name]?.message as string}
                  {...register(field.name, {
                    required: field.required
                      ? "Поле обязательно."
                      : false,
                    minLength: field.minLength
                      ? {
                          value: field.minLength,
                          message: `Минимум ${field.minLength} символов.`,
                        }
                      : undefined,
                  })}
                />
              </motion.div>
            );

          case "select":
            return (
              <motion.div
                key={field.name}
                {...animation}
              >
                <Select
                  label={field.label}
                  options={field.options ?? []}
                  error={errors[field.name]?.message as string}
                  {...register(field.name, {
                    required: field.required
                      ? "Поле обязательно."
                      : false,
                  })}
                />
              </motion.div>
            );

          default:
            return null;
        }
      })}

      <motion.div
        className="pt-3"
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: fields.length * 0.07,
          duration: 0.35,
        }}
      >
        <Button
  type="submit"
  loading={loading}
  disabled={loading}
>
  Отправить
</Button>
      </motion.div>
      
        </form>
  )}
</AnimatePresence>
);
}