import Flutterwave from 'flutterwave-node-v3';

// Lazy initialization to prevent build errors when keys are not set
let flwInstance: typeof Flutterwave.prototype | null = null;

function getFlutterwaveClient() {
    if (flwInstance) return flwInstance;

    const publicKey = process.env.NEXT_PUBLIC_FLUTTERWAVE_PUBLIC_KEY;
    const secretKey = process.env.FLUTTERWAVE_SECRET_KEY;

    if (!publicKey || !secretKey) {
        return null;
    }

    flwInstance = new Flutterwave(publicKey, secretKey);
    return flwInstance;
}

export interface PaymentInitData {
    orderId: string;
    amount: number;
    currency: string;
    customerEmail: string;
    customerName: string;
    customerPhone?: string;
}

export interface PaymentResponse {
    status: 'success' | 'error';
    paymentUrl?: string;
    transactionId?: string;
    message?: string;
}

/**
 * Initialize Flutterwave payment
 */
export async function initializeFlutterwavePayment(
    data: PaymentInitData
): Promise<PaymentResponse> {
    try {
        const flw = getFlutterwaveClient();

        if (!flw) {
            return {
                status: 'error',
                message: 'Payment gateway not configured. Please contact support.',
            };
        }

        const payload = {
            tx_ref: `MOYO-${data.orderId}-${Date.now()}`,
            amount: data.amount.toString(),
            currency: data.currency,
            redirect_url: `${process.env.NEXT_PUBLIC_SITE_URL}/api/payments/callback/flutterwave`,
            customer: {
                email: data.customerEmail,
                name: data.customerName,
                phonenumber: data.customerPhone || '',
            },
            customizations: {
                title: 'MOYO Trail',
                description: `Order #${data.orderId}`,
                logo: `${process.env.NEXT_PUBLIC_SITE_URL}/logo.png`,
            },
            meta: {
                orderId: data.orderId,
            },
        };

        const response = await flw.Charge.card(payload);

        if (response.status === 'success') {
            return {
                status: 'success',
                paymentUrl: response.meta.authorization.redirect,
                transactionId: response.data.flw_ref,
            };
        } else {
            return {
                status: 'error',
                message: response.message || 'Payment initialization failed',
            };
        }
    } catch (error: any) {
        console.error('Flutterwave initialization error:', error);
        return {
            status: 'error',
            message: error.message || 'Payment initialization failed',
        };
    }
}

/**
 * Verify Flutterwave payment
 */
export async function verifyFlutterwavePayment(
    transactionId: string
): Promise<{
    success: boolean;
    orderId?: string;
    amount?: number;
    currency?: string;
}> {
    try {
        const flw = getFlutterwaveClient();

        if (!flw) {
            return { success: false };
        }

        const response = await flw.Transaction.verify({ id: transactionId });

        if (
            response.status === 'success' &&
            response.data.status === 'successful'
        ) {
            return {
                success: true,
                orderId: response.data.meta?.orderId,
                amount: parseFloat(response.data.amount),
                currency: response.data.currency,
            };
        }

        return { success: false };
    } catch (error) {
        console.error('Flutterwave verification error:', error);
        return { success: false };
    }
}
