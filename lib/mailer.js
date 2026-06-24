import { Resend } from 'resend';

const resend = new Resend(process.env.re_fKY43UCR_L6EATYB9uAdBWRUmMv9NcTJ7);

export async function sendApplicationEmail(data) {
  try {
    await resend.emails.send({
      from: 'Заявки <onboarding@resend.dev>',
      to: process.env.RECIPIENT_EMAIL,
      subject: `Новая заявка на модератора от ${data.discordUsername}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #5865F2;">Новая заявка на модератора</h2>
          <div style="background: #f4f4f4; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Discord:</strong> ${data.discordUsername}</p>
            <p><strong>Стаж:</strong> ${data.experience}</p>
            <p><strong>Дата рождения:</strong> ${data.birthDate}</p>
            <p><strong>Мотивация:</strong> ${data.motivation}</p>
          </div>
        </div>
      `,
    });
    return { success: true };
  } catch (error) {
    console.error('Ошибка отправки:', error);
    return { success: false, error: 'Ошибка отправки' };
  }
}