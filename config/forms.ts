import { FormField } from "@/types/form";

export const complaintFields: FormField[] = [
  {
    name: "nickname",
    label: "Ваш игровой ник",
    type: "text",
    required: true,
    placeholder: "Введите ник",
  },

  {
    name: "target",
    label: "Ник нарушителя",
    type: "text",
    required: true,
  },

  {
    name: "date",
    label: "Дата нарушения",
    type: "date",
    required: true,
  },

  {
    name: "reason",
    label: "Тип нарушения",
    type: "select",
    required: true,
    options: [
      "Оскорбление",
      "Нарушение правил семьи",
      "Другое",
    ],
  },

  {
    name: "description",
    label: "Описание ситуации",
    type: "textarea",
    required: true,
    minLength: 5,
},
  {
  type: "textarea",
  name: "proof",
  label: "Ссылки на доказательства",
  placeholder:
    "Вставьте ссылки на YouTube, Imgur, Discord, Streamable, Google Drive или  другой ресурс. Можно несколько ссылок — каждая с новой строки.",
}
];

export const vacationFields: FormField[] = [
  {
    name: "nickname",
    label: "Ваш игровой ник",
    type: "text",
    required: true,
  },
  {
    name: "start",
    label: "Дата начала отпуска",
    type: "date",
    required: true,
  },
  {
    name: "end",
    label: "Дата окончания отпуска",
    type: "date",
    required: true,
  },
  {
    name: "reason",
    label: "Причина отпуска",
    type: "textarea",
    required: true,
  },
];

export const fatmFields: FormField[] = [
  {
    name: "nickname",
    label: "Ваш игровой ник",
    type: "text",
    required: true,
  },
  {
    name: "age",
    label: "Возраст",
    type: "text",
    required: true,
  },
  {
    name: "timezone",
    label: "В какое время чаще всего онлайн?",
    type: "text",
    required: true,
  },
  {
    name:"why",
    label:"Почему хотите вступить",
    type:"textarea",
    required:true,
    minLength:5,
}
];

export const vzpFields: FormField[] = [
  {
    name: "nickname",
    label: "Ваш игровой ник",
    type: "text",
    required: true,
  },
  {
    name: "age",
    label: "Возраст",
    type: "text",
    required: true,
  },
  {
    name: "experience",
    label: "Урон в арене 15/15",
    type: "textarea",
    required: true,
  },
  {
    name: "online",
    label: "В какое время чаще всего онлайн?",
    type: "text",
    required: true,
  },
  {
    name: "why",
    label: "Как оцениваете свою стрельбу?",
    type: "textarea",
    required: true,
  },
];

export const mainFields: FormField[] = [
  {
    name: "nickname",
    label: "Ваш игровой ник",
    type: "text",
    required: true,
  },
  {
  type: "textarea",
  name: "mp",
  label: "Ссылки мероприятий",
  placeholder:
    "Вставьте ссылки на YouTube, Imgur, Discord, Streamable, Google Drive или  другой ресурс. Можно несколько ссылок — каждая с новой строки.",
}
];