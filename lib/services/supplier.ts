export interface ReplenishmentItem {
    sku: string;
    name: string;
    currentStock: number;
    orderQuantity: number;
}

/**
 * Generate a professional replenishment email for suppliers
 */
export function generateReplenishmentEmail(
    supplierName: string,
    items: ReplenishmentItem[]
): string {
    const tableRows = items
        .map(
            (item) =>
                `| ${item.sku} | ${item.name} | ${item.currentStock} | ${item.orderQuantity} |`
        )
        .join('\n');

    return `
Subject: Purchase Order - MOYO Trail - ${new Date().toLocaleDateString()}

Dear ${supplierName},

I hope this email finds you well.

Based on our recent sales volume at MOYO Trail, we would like to place an order for the following items to replenish our stock:

| SKU | Product Name | Current Stock | Order Qty |
|:---|:---|:---:|:---:|
${tableRows}

Please confirm availability of these items and send through the pro-forma invoice for payment.

We would appreciate it if you could also provide an estimated lead time for delivery to our Johannesburg warehouse once payment is cleared.

Thank you for your continued support in equipping African adventurers.

Best regards,

Procurement Team
MOYO Trail
www.moyotrail.co.za
+27 11 234 5678
`.trim();
}

/**
 * Send replenishment email (mock)
 * In a real app, this would use SendGrid, Resend, or similar
 */
export async function sendReplenishmentOrder(
    supplierEmail: string,
    supplierName: string,
    items: ReplenishmentItem[]
) {
    const emailBody = generateReplenishmentEmail(supplierName, items);

    console.log(`Sending replenishment email to ${supplierEmail}:`);
    console.log(emailBody);

    // Placeholder for actual email sending logic
    return { success: true, message: 'Replenishment order sent to supplier' };
}
