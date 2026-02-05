import { Resend } from 'resend';

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY);

// Email sender configuration
const FROM_EMAIL = process.env.EMAIL_FROM || 'MOYO Trail <noreply@moyotrail.co.za>';
const REPLY_TO = process.env.EMAIL_REPLY_TO || 'support@moyotrail.co.za';

export interface EmailContent {
    to: string;
    subject: string;
    html: string;
}

/**
 * Send email using Resend
 */
export async function sendEmail({ to, subject, html }: EmailContent) {
    // If no API key, log and return mock response (for development)
    if (!process.env.RESEND_API_KEY) {
        console.log('[Email Service - Dev Mode]');
        console.log(`To: ${to}`);
        console.log(`Subject: ${subject}`);
        return { success: true, messageId: `dev-${Date.now()}` };
    }

    try {
        const { data, error } = await resend.emails.send({
            from: FROM_EMAIL,
            to: [to],
            replyTo: REPLY_TO,
            subject,
            html,
        });

        if (error) {
            console.error('[Email Service Error]:', error);
            return { success: false, error: error.message };
        }

        console.log(`[Email Sent] To: ${to}, ID: ${data?.id}`);
        return { success: true, messageId: data?.id };
    } catch (err) {
        console.error('[Email Service Exception]:', err);
        return { success: false, error: 'Failed to send email' };
    }
}

/**
 * Generate HTML for Order Confirmation
 */
export function generateOrderConfirmationEmail(order: any): string {
    const itemsList = order.items
        .map(
            (item: any) => `
        <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                <strong>${item.name}</strong><br/>
                <span style="color: #666; font-size: 0.85em;">Qty: ${item.quantity}</span>
            </td>
            <td style="padding: 12px 0; border-bottom: 1px solid #eee; text-align: right;">
                R ${(item.price * item.quantity).toFixed(2)}
            </td>
        </tr>`
        )
        .join('');

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
            <!-- Header -->
            <div style="background: #000; padding: 30px; text-align: center;">
                <h1 style="color: #fff; margin: 0; font-size: 28px; letter-spacing: -1px;">MOYO Trail</h1>
                <p style="color: #888; margin: 5px 0 0; font-size: 12px; text-transform: uppercase; letter-spacing: 2px;">Gear Up for Africa</p>
            </div>
            
            <!-- Content -->
            <div style="padding: 30px;">
                <h2 style="color: #333; margin-top: 0;">Order Confirmed! 🎉</h2>
                <p>Hi ${order.user?.name || 'Adventurer'},</p>
                <p>Thanks for your order! We're getting your gear ready for your next expedition.</p>
                
                <!-- Order Details -->
                <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 25px 0;">
                    <p style="margin: 0 0 15px; font-size: 12px; text-transform: uppercase; color: #888; font-weight: bold;">
                        Order #${order.id.slice(0, 8).toUpperCase()}
                    </p>
                    <table style="width: 100%; border-collapse: collapse;">
                        ${itemsList}
                    </table>
                    <table style="width: 100%; margin-top: 15px;">
                        <tr>
                            <td style="color: #666;">Subtotal</td>
                            <td style="text-align: right;">R ${order.subtotal.toFixed(2)}</td>
                        </tr>
                        <tr>
                            <td style="color: #666;">Shipping</td>
                            <td style="text-align: right;">R ${order.shippingCost.toFixed(2)}</td>
                        </tr>
                        ${order.discountAmount ? `
                        <tr>
                            <td style="color: #22c55e;">Discount</td>
                            <td style="text-align: right; color: #22c55e;">-R ${order.discountAmount.toFixed(2)}</td>
                        </tr>
                        ` : ''}
                        <tr>
                            <td style="font-weight: bold; font-size: 1.1em; padding-top: 10px;">Total</td>
                            <td style="text-align: right; font-weight: bold; font-size: 1.1em; padding-top: 10px;">R ${order.total.toFixed(2)}</td>
                        </tr>
                    </table>
                </div>

                <!-- Shipping Address -->
                <h3 style="color: #333; margin-bottom: 10px;">Shipping to:</h3>
                <p style="color: #666; line-height: 1.6; margin: 0;">
                    ${order.address?.fullName}<br/>
                    ${order.address?.addressLine1}<br/>
                    ${order.address?.addressLine2 ? order.address.addressLine2 + '<br/>' : ''}
                    ${order.address?.city}, ${order.address?.postalCode}<br/>
                    ${order.address?.country}
                </p>

                <!-- CTA Button -->
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${process.env.NEXT_PUBLIC_SITE_URL}/order-confirmation/${order.id}" 
                       style="background: #e67e22; color: #fff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                        View Order Status
                    </a>
                </div>

                <p style="color: #666;">If you have any questions, just reply to this email or reach us on WhatsApp.</p>
            </div>

            <!-- Footer -->
            <div style="background: #f5f5f5; padding: 20px; text-align: center; border-top: 1px solid #eee;">
                <p style="margin: 0; color: #888; font-size: 12px;">
                    MOYO Trail · Johannesburg, South Africa<br/>
                    <a href="${process.env.NEXT_PUBLIC_SITE_URL}" style="color: #e67e22;">www.moyotrail.co.za</a>
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
}

/**
 * Generate HTML for "Out for Delivery"
 */
export function generateOutForDeliveryEmail(order: any): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%); padding: 30px; text-align: center;">
                <h1 style="color: #fff; margin: 0; font-size: 28px; letter-spacing: -1px;">MOYO Trail</h1>
                <p style="color: rgba(255,255,255,0.8); margin: 10px 0 0; font-size: 14px;">📦 Your gear is on the move!</p>
            </div>
            
            <!-- Content -->
            <div style="padding: 30px;">
                <h2 style="color: #333; margin-top: 0;">Your Adventure is on its Way! 🚚</h2>
                <p>Hi ${order.user?.name || 'Adventurer'},</p>
                <p>Great news! Your order <strong>#${order.id.slice(0, 8).toUpperCase()}</strong> has been picked up by our courier and is now out for delivery.</p>
                
                <div style="background: #f0fdf4; border: 1px solid #22c55e; border-radius: 8px; padding: 20px; margin: 25px 0;">
                    <p style="margin: 0; color: #166534; font-weight: bold;">
                        ✅ Expect delivery within the estimated timeframe for your region.
                    </p>
                </div>

                <!-- CTA Button -->
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${process.env.NEXT_PUBLIC_SITE_URL}/order-confirmation/${order.id}" 
                       style="background: #000; color: #fff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                        Track Order Status
                    </a>
                </div>

                <p style="color: #666;">If you have any questions, just reply to this email.</p>
            </div>

            <!-- Footer -->
            <div style="background: #f5f5f5; padding: 20px; text-align: center; border-top: 1px solid #eee;">
                <p style="margin: 0; color: #888; font-size: 12px;">
                    Stay Safe on the Trail.<br/>
                    MOYO Trail · Johannesburg, South Africa
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
}

/**
 * Generate HTML for Abandoned Cart Recovery
 */
export function generateAbandonedCartEmail(cart: any): string {
    const itemsList = cart.items
        .map(
            (item: any) => `
        <tr>
            <td style="padding: 12px 0; border-bottom: 1px solid #eee;">
                <strong>${item.product?.name || 'Trail Gear'}</strong><br/>
                <span style="color: #666; font-size: 0.85em;">Qty: ${item.quantity}</span>
            </td>
            <td style="padding: 12px 0; border-bottom: 1px solid #eee; text-align: right;">
                R ${((item.product?.price || 0) * item.quantity).toFixed(2)}
            </td>
        </tr>`
        )
        .join('');

    const cartTotal = cart.items.reduce((sum: number, item: any) =>
        sum + ((item.product?.price || 0) * item.quantity), 0);

    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
            <!-- Header -->
            <div style="background: #000; padding: 30px; text-align: center;">
                <h1 style="color: #fff; margin: 0; font-size: 28px; letter-spacing: -1px;">MOYO Trail</h1>
            </div>
            
            <!-- Content -->
            <div style="padding: 30px;">
                <h2 style="color: #333; margin-top: 0; text-align: center;">Don't leave your gear behind! 🎒</h2>
                <p>Hi Adventurer,</p>
                <p>We noticed you left some adventure essentials in your cart. These items are designed for the wild and are waiting for you!</p>
                
                <!-- Cart Items -->
                <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 25px 0;">
                    <p style="margin: 0 0 15px; font-size: 12px; text-transform: uppercase; color: #888; font-weight: bold;">
                        Items in your cart:
                    </p>
                    <table style="width: 100%; border-collapse: collapse;">
                        ${itemsList}
                    </table>
                    <div style="margin-top: 15px; padding-top: 15px; border-top: 2px solid #ddd; text-align: right;">
                        <strong style="font-size: 1.1em;">Cart Total: R ${cartTotal.toFixed(2)}</strong>
                    </div>
                </div>

                <!-- CTA Button -->
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${process.env.NEXT_PUBLIC_SITE_URL}/cart" 
                       style="background: #e67e22; color: #fff; padding: 16px 32px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block; font-size: 16px;">
                        Complete Your Order
                    </a>
                </div>

                <p style="color: #666; text-align: center;">Need help? Just reply to this email.</p>
            </div>

            <!-- Footer -->
            <div style="background: #f5f5f5; padding: 20px; text-align: center; border-top: 1px solid #eee;">
                <p style="margin: 0; color: #888; font-size: 12px;">
                    The wild is calling.<br/>
                    MOYO Trail · Johannesburg, South Africa
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
}

/**
 * Generate HTML for Password Reset
 */
export function generatePasswordResetEmail(resetUrl: string, userName?: string): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
            <!-- Header -->
            <div style="background: #000; padding: 30px; text-align: center;">
                <h1 style="color: #fff; margin: 0; font-size: 28px; letter-spacing: -1px;">MOYO Trail</h1>
            </div>
            
            <!-- Content -->
            <div style="padding: 30px;">
                <h2 style="color: #333; margin-top: 0;">Reset Your Password</h2>
                <p>Hi ${userName || 'Adventurer'},</p>
                <p>We received a request to reset your password. Click the button below to create a new password:</p>
                
                <!-- CTA Button -->
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${resetUrl}" 
                       style="background: #e67e22; color: #fff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                        Reset Password
                    </a>
                </div>

                <p style="color: #666; font-size: 14px;">This link will expire in 1 hour for security reasons.</p>
                <p style="color: #666; font-size: 14px;">If you didn't request this reset, you can safely ignore this email.</p>
            </div>

            <!-- Footer -->
            <div style="background: #f5f5f5; padding: 20px; text-align: center; border-top: 1px solid #eee;">
                <p style="margin: 0; color: #888; font-size: 12px;">
                    MOYO Trail · Johannesburg, South Africa
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
}

/**
 * Generate HTML for Newsletter Welcome
 */
export function generateNewsletterWelcomeEmail(): string {
    return `
    <!DOCTYPE html>
    <html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
    </head>
    <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
        <div style="background: #fff; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.05);">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #e67e22 0%, #d35400 100%); padding: 40px; text-align: center;">
                <h1 style="color: #fff; margin: 0; font-size: 32px; letter-spacing: -1px;">MOYO Trail</h1>
                <p style="color: rgba(255,255,255,0.9); margin: 10px 0 0; font-size: 16px;">Welcome to the adventure! 🏕️</p>
            </div>
            
            <!-- Content -->
            <div style="padding: 30px;">
                <h2 style="color: #333; margin-top: 0;">You're In!</h2>
                <p>Hey Adventurer,</p>
                <p>Thanks for joining the MOYO Trail community! You're now part of a tribe that lives for the outdoors.</p>
                
                <div style="background: #fff8f0; border-left: 4px solid #e67e22; padding: 15px 20px; margin: 25px 0;">
                    <p style="margin: 0; font-weight: bold; color: #333;">🎁 Your Welcome Gift</p>
                    <p style="margin: 10px 0 0; color: #666;">Use code <strong style="color: #e67e22; font-size: 1.2em;">WELCOME10</strong> for 10% off your first order!</p>
                </div>

                <p>Here's what you can expect:</p>
                <ul style="color: #666; line-height: 1.8;">
                    <li>Exclusive deals and early access to sales</li>
                    <li>Trail-tested gear guides and tips</li>
                    <li>Adventure inspiration from fellow explorers</li>
                </ul>

                <!-- CTA Button -->
                <div style="text-align: center; margin: 30px 0;">
                    <a href="${process.env.NEXT_PUBLIC_SITE_URL}/shop" 
                       style="background: #e67e22; color: #fff; padding: 14px 28px; text-decoration: none; border-radius: 6px; font-weight: bold; display: inline-block;">
                        Start Exploring
                    </a>
                </div>
            </div>

            <!-- Footer -->
            <div style="background: #f5f5f5; padding: 20px; text-align: center; border-top: 1px solid #eee;">
                <p style="margin: 0; color: #888; font-size: 12px;">
                    Gear Up for Africa.<br/>
                    MOYO Trail · Johannesburg, South Africa
                </p>
            </div>
        </div>
    </body>
    </html>
    `;
}
