import { NextResponse } from 'next/server';
import { z } from 'zod';
import { sendApplicationEmail } from '../../../lib/mailer';


// Схема валидации данных формы
const applicationSchema = z.object({
  discordUsername: z
    .string()
    .min(2, 'Имя должно содержать минимум 2 символа')
    .max(32, 'Имя слишком длинное'),
  experience: z
    .string()
    .min(10, 'Опишите ваш опыт подробнее (минимум 10 символов)')
    .max(1000, 'Описание слишком длинное'),
  motivation: z
    .string()
    .min(20, 'Расскажите подробнее о мотивации (минимум 20 символов)')
    .max(2000, 'Текст слишком длинный'),
  birthDate: z
    .string()
    .min(1, 'Укажите дату рождения')
    .refine((date) => {
      const birthDate = new Date(date);
      const today = new Date();
      const age = today.getFullYear() - birthDate.getFullYear();
      return age >= 13;
    }, 'Вам должно быть минимум 13 лет'),
});

// Обработчик POST запросов
export async function POST(request) {
  try {
    // 1. Получаем данные из тела запроса
    const body = await request.json();
    console.log('📩 Получена заявка:', body);

    // 2. Валидируем данные через Zod
    const validatedData = applicationSchema.parse(body);

    // 3. Отправляем email через Resend
    const result = await sendApplicationEmail(validatedData);

    // 4. Проверяем результат отправки
    if (!result.success) {
      console.error('❌ Ошибка отправки email:', result.error);
      return NextResponse.json(
        { 
          error: 'Ошибка при отправке заявки',
          details: result.error 
        },
        { status: 500 }
      );
    }

    console.log('✅ Заявка успешно отправлена на email');

    // 5. Возвращаем успешный ответ
    return NextResponse.json(
      { 
        message: 'Заявка успешно отправлена',
        id: result.data?.id 
      },
      { status: 200 }
    );
  } catch (error) {
    // Обработка ошибок валидации Zod
    if (error instanceof z.ZodError) {
      console.error('⚠️ Ошибка валидации:', error.errors);
      return NextResponse.json(
        { 
          error: 'Ошибка валидации данных',
          details: error.errors.map((e) => ({
            field: e.path.join('.'),
            message: e.message,
          })),
        },
        { status: 400 }
      );
    }

    // Обработка остальных ошибок
    console.error('💥 Ошибка обработки заявки:', error);
    return NextResponse.json(
      { 
        error: 'Внутренняя ошибка сервера',
        message: error.message 
      },
      { status: 500 }
    );
  }
}

// Обработчик GET запросов (опционально - для проверки что маршрут работает)
export async function GET() {
  return NextResponse.json(
    { 
      message: 'API маршрут /api/apply работает',
      method: 'POST',
      status: 'ok' 
    },
    { status: 200 }
  );
}
