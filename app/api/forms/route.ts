import { NextResponse } from "next/server";

import { generateTicketId } from "@/lib/generateTicket";
import { checkRateLimit } from "@/lib/rateLimit";




const WEBHOOKS: Record<string, string | undefined> = {
  complaint: process.env.DISCORD_WEBHOOK_COMPLAINT,
  vacation: process.env.DISCORD_WEBHOOK_VACATION,
  fatm: process.env.DISCORD_WEBHOOK_FATM,
  vzp: process.env.DISCORD_WEBHOOK_VZP,
  main: process.env.DISCORD_WEBHOOK_MAIN,
};

const TITLES: Record<string, string> = {
  complaint: "🛡 Жалоба на члена семьи",
  vacation: "🏖 Заявление на отпуск",
  fatm: "💊 Заявка в FARM Department",
  vzp: "📋 Заявка в VZP",
  main: "👑 Повышение MAIN",
};

const COLORS: Record<string, number> = {
  complaint: 0xB1001C,
  vacation: 0xB1001C,
  fatm: 0xB1001C,
  vzp: 0xB1001C,
  main: 0xB1001C,
};

const LABELS: Record<string, string> = {
  nickname: "👤 Ваш никнейм",
  target: "🎯 Никнейм нарушителя",
  reason: "⚠ Причина",
  date:
"📅 Дата",

Date:
"📅 Дата",
  description: "📝 Описание ситуации",
  proof: "📎 Доказательства",

  start: "📅 Начало отпуска",
  end: "📅 Конец отпуска",

  age: "🎂 Возраст",
  timezone: "🌍 Часовой пояс",
  experience: "💼 Опыт",
  why: "💬 Почему хотите вступить",

  online: "🟢 Онлайн",
  events: "🎉 Мероприятия",

  image: "🖼 Скриншоты",
  video: "🎥 Видео",
  mp: "📎 Мероприятия",
};

export async function POST(req: Request) {
  try {
    const form = await req.formData();

const ip =
  req.headers.get("x-forwarded-for") ??
  "unknown";

if (!checkRateLimit(ip)) {
  return NextResponse.json(
    {
      error:
        "Подождите 30 секунд перед повторной отправкой.",
    },
    {
      status: 429,
    }
  );
}

const formType = String(
  form.get("formType")
);

const webhook = WEBHOOKS[formType];

if (!webhook) {
  return NextResponse.json(
    {
      error:
        "Webhook не найден.",
    },
    {
      status: 500,
    }
  );
}

const nickname = form.get("nickname");

if (!nickname) {
  return NextResponse.json(
    {
      error: "Укажите ник.",
    },
    {
      status: 400,
    }
  );
}

const fields: {
  name: string;
  value: string;
  inline: boolean;
}[] = [];

const files: File[] = [];

let totalSize = 0;

for (const [key, value] of form.entries()) {

  if (key === "formType")
    continue;

  if (
    value instanceof File &&
    value.size > 0
  ) {

   

   

    totalSize += value.size;

    files.push(value);

    continue;
  }

  fields.push({
    name: 
LABELS [key.toLowerCase()] ??
key,
    value:
      String(value || "-"),
    inline: false,
  });
}





const ticketId =
  generateTicketId();
  if (files.length) {
  fields.push({
    name: "📎 Вложения",
    value: files
      .map(file => `• ${file.name}`)
      .join("\n"),
    inline: false,
  });
}



const embed = {
  title: TITLES[formType],
  color: COLORS[formType],

  author: {
    name: "MERCER FAMILY PORTAL",
    icon_url:
      "https://cdn.discordapp.com/attachments/1521196461943951640/1526874671100723281/332A8832-05AC-452F-A8D3-59E8AED974CC.png?ex=6a589c59&is=6a574ad9&hm=2cec19a941037ac00ccae64ad9f10c435453164fd1f67330887d400b891fbd80&",
  },

  

  fields,

  footer: {
    text: `${ticketId} • MERCER FAMILY PORTAL`,
  },

  timestamp: new Date().toISOString(),
};

const payload = new FormData();

payload.append(
  "payload_json",
  JSON.stringify({
    username: "MERCER FAMILY ",

    avatar_url:
      "https://cdn.discordapp.com/attachments/1521196461943951640/1526874671100723281/332A8832-05AC-452F-A8D3-59E8AED974CC.png?ex=6a589c59&is=6a574ad9&hm=2cec19a941037ac00ccae64ad9f10c435453164fd1f67330887d400b891fbd80&",

    embeds: [embed],
  })
);

files.forEach((file, index) => {
  payload.append(
    `files[${index}]`,
    file
  );
});

const discord = await fetch(
  webhook,
  {
    method: "POST",
    body: payload,
  }
);

if (!discord.ok) {
  const error =
    await discord.text();

  console.error(error);

  return NextResponse.json(
    {
      error:
        "Ошибка Discord Webhook.",
    },
    {
      status: 500,
    }
  );
}

return NextResponse.json({
  success: true,
});
} catch (error) {

  console.error(error);

  return NextResponse.json(
    {
      error: "Server Error",
    },
    {
      status: 500,
    }
  );

}
}