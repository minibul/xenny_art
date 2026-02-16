// Stripe Integration Mock
// В продакшене здесь будет настоящий Stripe SDK

export interface PaymentIntent {
  id: string;
  amount: number;
  currency: string;
  status: 'succeeded' | 'processing' | 'failed';
}

export interface CreatePaymentIntentParams {
  amount: number;
  currency: string;
  metadata?: Record<string, string>;
}

/**
 * Создает платежный интент (mock)
 * В реальном приложении это будет вызов к вашему backend API,
 * который создаст платежный интент через Stripe
 */
export async function createPaymentIntent(
  params: CreatePaymentIntentParams
): Promise<PaymentIntent> {
  // Симуляция задержки сети
  await new Promise((resolve) => setTimeout(resolve, 1000));

  // Симуляция успешного создания платежного интента
  return {
    id: `pi_mock_${Date.now()}`,
    amount: params.amount,
    currency: params.currency,
    status: 'processing',
  };
}

/**
 * Подтверждает платеж (mock)
 * В реальном приложении здесь будет использоваться Stripe Elements
 * для безопасной обработки данных карты
 */
export async function confirmPayment(
  paymentIntentId: string,
  cardDetails: {
    cardNumber: string;
    cardExpiry: string;
    cardCVC: string;
  }
): Promise<PaymentIntent> {
  // Симуляция задержки обработки платежа
  await new Promise((resolve) => setTimeout(resolve, 1500));

  // Валидация номера карты (очень упрощенная)
  const isValidCard = cardDetails.cardNumber.replace(/\s/g, '').length >= 13;

  if (!isValidCard) {
    throw new Error('Invalid card number');
  }

  // Симуляция успешного платежа
  return {
    id: paymentIntentId,
    amount: 0, // В реальном приложении это будет реальная сумма
    currency: 'eur',
    status: 'succeeded',
  };
}

/**
 * Инструкции по интеграции с реальным Stripe:
 * 
 * 1. Установите Stripe SDK:
 *    npm install @stripe/stripe-js @stripe/react-stripe-js
 * 
 * 2. Создайте аккаунт на stripe.com и получите API ключи
 * 
 * 3. Создайте backend endpoint для создания PaymentIntent:
 *    POST /api/create-payment-intent
 *    
 *    const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);
 *    
 *    const paymentIntent = await stripe.paymentIntents.create({
 *      amount: 2000, // сумма в центах
 *      currency: 'eur',
 *      metadata: { orderId: '123' }
 *    });
 * 
 * 4. На фронтенде используйте Stripe Elements для безопасного ввода карты:
 *    import { Elements, CardElement } from '@stripe/react-stripe-js';
 *    import { loadStripe } from '@stripe/stripe-js';
 *    
 *    const stripePromise = loadStripe('pk_test_YOUR_PUBLISHABLE_KEY');
 * 
 * 5. Никогда не храните данные карт на своем сервере!
 *    Stripe Elements отправляет их напрямую в Stripe.
 */
