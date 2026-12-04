
exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method not allowed" };
  }

  try {
    const data = JSON.parse(event.body || "{}");

    const { firstName, lastName, phone, age, course } = data;

    if (!firstName || !lastName || !phone || !age || !course) {
      return {
        statusCode: 400,
        body: JSON.stringify({ error: "Barcha maydonlarni to‘ldiring." })
      };
    }

    const token = process.env.BOT_TOKEN;
    const channel = process.env.CHANNEL_ID;

    if (!token || !channel) {
      throw new Error("Telegram sozlamalari topilmadi.");
    }

    const message =
`🆕 YANGI O‘QUVCHI RO‘YXATDAN O‘TDI!

👤 Ismi: ${firstName}
👤 Familiyasi: ${lastName}
📞 Telefon: ${phone}
🎂 Yoshi: ${age}
📚 Kurs: ${course}`;

    const telegram = await fetch(
      `https://api.telegram.org/bot${token}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: channel,
          text: message
        })
      }
    );

    const result = await telegram.json();

    if (!result.ok) {
      throw new Error("Telegram xabarni yubora olmadi.");
    }

    return {
      statusCode: 200,
      body: JSON.stringify({ success: true })
    };

  } catch (error) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message })
    };
  }
};
