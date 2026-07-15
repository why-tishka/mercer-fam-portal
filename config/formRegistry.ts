import {
  complaintFields,
  vacationFields,
  fatmFields,
  vzpFields,
  mainFields,
} from "./forms";

export const FORM_REGISTRY = {
  complaint: {
    title: "Жалоба на члена семьи",
    fields: complaintFields,
    color: 0xdc2626,
  },

  vacation: {
    title: "Отпуск",
    fields: vacationFields,
    color: 0x16a34a,
  },

  fatm: {
    title: "Анкета FARM Department",
    fields: fatmFields,
    color: 0x2563eb,
  },

  vzp: {
    title: "Анкета VZP",
    fields: vzpFields,
    color: 0x7c3aed,
  },

  main: {
    title: "Отчет для MAIN",
    fields: mainFields,
    color: 0xfacc15,
  },
} as const;