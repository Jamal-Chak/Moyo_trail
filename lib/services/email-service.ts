// Email service using Resend (recommended) or SendGrid
// Install: npm install resend

interface SendEmailParams {
    to: string
    subject: string
    html: string
    from?: string
}

interface OrderEmailParams {
    orderNumber: string
    customerName: string
    customerEmail: string
    items: Array<{
        name: string
        quantity: number
        price: number
        image?: string
    }>
    subtotal: number
    shipping: number
    total: number
    currency: string
    shippingAddress: {
        fullName: string
        addressLine1: string
        addressLine2?: string
        city: string
        postalCode: string
        country: string
    }
}

/**
 * Email service
 * To use: Set RESEND_API_KEY in .env.local
 */
export class EmailService {
    private apiKey: string | undefined
    private fromEmail: string

    constructor() {
        this.apiKey = process.env.RESEND_API_KEY
        this.fromEmail = process.env.EMAIL_FROM || 'MOYO Trail <orders@moyotrail.africa>'
    }

    /**
     * Send a generic email
     */
    async sendEmail({ to, subject, html, from }: SendEmailParams): Promise<boolean> {
        if (!this.apiKey) {
            console.warn('⚠️  RESEND_API_KEY not configured. Email not sent.')
            console.log('📧 Would send email:', { to, subject })
            return false
        }

        try {
            const response = await fetch('https://api.resend.com/emails', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    from: from || this.fromEmail,
                    to,
                    subject,
                    html,
                }),
            })

            if (!response.ok) {
                const error = await response.json()
                console.error('Email send failed:', error)
                return false
            }

            console.log('✅ Email sent successfully to:', to)
            return true
        } catch (error) {
            console.error('Email error:', error)
            return false
        }
    }

    /**
     * Send order confirmation email
     */
    async sendOrderConfirmation(params: OrderEmailParams): Promise<boolean> {
        const html = this.getOrderConfirmationTemplate(params)

        return this.sendEmail({
            to: params.customerEmail,
            subject: `Order Confirmation #${params.orderNumber}`,
            html,
        })
    }

    /**
     * Send shipping notification
     */
    async sendShippingNotification(params: OrderEmailParams & { trackingNumber?: string }): Promise<boolean> {
        const html = this.getShippingTemplate(params)

        return this.sendEmail({
            to: params.customerEmail,
            subject: `Your Order is on the Way! #${params.orderNumber}`,
            html,
        })
    }

    /**
     * Order confirmation template
     */
    private getOrderConfirmationTemplate(params: OrderEmailParams): string {
        const itemsHtml = params.items
            .map(
                (item) => `
        <tr>
          <td style="padding: 12px; border-bottom: 1px solid #eee;">
            ${item.image ? `<img src="${item.image}" alt="${item.name}" style="width: 60px; height: 60px; object-fit: cover; border-radius: 4px; margin-right: 12px; vertical-align: middle;">` : ''}
            <strong>${item.name}</strong>
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: center;">
            ${item.quantity}
          </td>
          <td style="padding: 12px; border-bottom: 1px solid #eee; text-align: right;">
            ${params.currency} ${(item.price * item.quantity).toFixed(2)}
          </td>
        </tr>
      `
            )
            .join('')

        return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Order Confirmation</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <!-- Header -->
          <tr>
            <td style="background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 40px; text-align: center;">
              <h1 style="margin: 0; color: white; font-size: 28px; font-weight: bold;">MOYO Trail</h1>
              <p style="margin: 8px 0 0; color: rgba(255,255,255,0.9); font-size: 14px;">Adventure Awaits</p>
            </td>
          </tr>
          
          <!-- Content -->
          <tr>
            <td style="padding: 40px;">
              <h2 style="margin: 0 0 16px; color: #1a1a1a; font-size: 24px;">Thank You for Your Order!</h2>
              <p style="margin: 0 0 24px; color: #666; line-height: 1.6;">
                Hi ${params.customerName},<br><br>
                We've received your order and will send you a shipping notification when it's on its way.
              </p>
              
              <div style="background-color: #f9fafb; border-radius: 8px; padding: 16px; margin-bottom: 24px;">
                <p style="margin: 0; color: #666; font-size: 14px;">Order Number</p>
                <p style="margin: 4px 0 0; color: #1a1a1a; font-size: 18px; font-weight: 600;">#${params.orderNumber}</p>
              </div>

              <!-- Items -->
              <h3 style="margin: 0 0 16px; color: #1a1a1a; font-size: 18px;">Order Items</h3>
              <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom: 24px;">
                ${itemsHtml}
              </table>

              <!-- Totals -->
              <table width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding: 8px 0; color: #666;">Subtotal</td>
                  <td style="padding: 8px 0; text-align: right; color: #1a1a1a;">${params.currency} ${params.subtotal.toFixed(2)}</td>
                </tr>
                <tr>
                  <td style="padding: 8px 0; color: #666;">Shipping</td>
                  <td style="padding: 8px 0; text-align: right; color: #1a1a1a;">${params.currency} ${params.shipping.toFixed(2)}</td>
                </tr>
                <tr style="border-top: 2px solid #eee;">
                  <td style="padding: 12px 0; color: #1a1a1a; font-size: 18px; font-weight: 600;">Total</td>
                  <td style="padding: 12px 0; text-align: right; color: #059669; font-size: 18px; font-weight: 600;">${params.currency} ${params.total.toFixed(2)}</td>
                </tr>
              </table>

              <!-- Shipping Address -->
              <h3 style="margin: 32px 0 16px; color: #1a1a1a; font-size: 18px;">Shipping Address</h3>
              <div style="background-color: #f9fafb; border-radius: 8px; padding: 16px;">
                <p style="margin: 0; color: #1a1a1a; line-height: 1.6;">
                  ${params.shippingAddress.fullName}<br>
                  ${params.shippingAddress.addressLine1}<br>
                  ${params.shippingAddress.addressLine2 ? params.shippingAddress.addressLine2 + '<br>' : ''}
                  ${params.shippingAddress.city}, ${params.shippingAddress.postalCode}<br>
                  ${params.shippingAddress.country}
                </p>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 24px; text-align: center; border-top: 1px solid #eee;">
              <p style="margin: 0 0 8px; color: #666; font-size: 14px;">
                Questions? Contact us at <a href="mailto:support@moyotrail.africa" style="color: #059669;">support@moyotrail.africa</a>
              </p>
              <p style="margin: 0; color: #999; font-size: 12px;">
                © ${new Date().getFullYear()} MOYO Trail. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `
    }

    /**
     * Shipping notification template
     */
    private getShippingTemplate(params: OrderEmailParams & { trackingNumber?: string }): string {
        return `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Shipping Notification</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; background-color: #f5f5f5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #f5f5f5; padding: 40px 20px;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color: white; border-radius: 8px; overflow: hidden; box-shadow: 0 2px 8px rgba(0,0,0,0.1);">
          <tr>
            <td style="background: linear-gradient(135deg, #059669 0%, #047857 100%); padding: 40px; text-align: center;">
              <h1 style="margin: 0; color: white; font-size: 28px; font-weight: bold;">📦 Your Order is on the Way!</h1>
            </td>
          </tr>
          
          <tr>
            <td style="padding: 40px;">
              <p style="margin: 0 0 24px; color: #666; line-height: 1.6; font-size: 16px;">
                Hi ${params.customerName},<br><br>
                Great news! Your order #${params.orderNumber} has been shipped and is on its way to you.
              </p>
              
              ${params.trackingNumber ? `
              <div style="background-color: #f0fdf4; border: 2px solid #059669; border-radius: 8px; padding: 20px; margin-bottom: 24px; text-align: center;">
                <p style="margin: 0 0 8px; color: #047857; font-size: 14px; font-weight: 600;">TRACKING NUMBER</p>
                <p style="margin: 0; color: #1a1a1a; font-size: 20px; font-weight: bold;">${params.trackingNumber}</p>
              </div>
              ` : ''}

              <p style="margin: 0; color: #666; line-height: 1.6;">
                Your order will be delivered to:<br><br>
                <strong>${params.shippingAddress.fullName}</strong><br>
                ${params.shippingAddress.addressLine1}<br>
                ${params.shippingAddress.addressLine2 ? params.shippingAddress.addressLine2 + '<br>' : ''}
                ${params.shippingAddress.city}, ${params.shippingAddress.postalCode}<br>
                ${params.shippingAddress.country}
              </p>
            </td>
          </tr>

          <tr>
            <td style="background-color: #f9fafb; padding: 24px; text-align: center; border-top: 1px solid #eee;">
              <p style="margin: 0 0 8px; color: #666; font-size: 14px;">
                Questions? Contact us at <a href="mailto:support@moyotrail.africa" style="color: #059669;">support@moyotrail.africa</a>
              </p>
              <p style="margin: 0; color: #999; font-size: 12px;">
                © ${new Date().getFullYear()} MOYO Trail. All rights reserved.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `
    }
}

export const emailService = new EmailService()
