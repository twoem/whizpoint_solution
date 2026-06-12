// Mocking WhatsApp API since a real integration requires webhooks/Facebook developer account
// This acts as a service layer that checks settings from where Admin sets them

export async function sendWhatsAppMessage(to: string, message: string) {
  try {
    // In a real scenario, this would read from the DB / API config
    const apiKey = localStorage.getItem('whatsapp_api_key');
    const sender = localStorage.getItem('whatsapp_number');

    // Check if configuration exists
    if (!apiKey || !sender) {
      console.warn('WhatsApp configuration is missing, falling back to mock send.');
      console.log(`[Mock WhatsApp -> ${to}]: ${message}`);
      return { success: true, mocked: true };
    }

    // Example payload for WhatsApp Cloud API
    const payload = {
      messaging_product: 'whatsapp',
      to: to.replace('+', ''), // WhatsApp API usually expects number without +
      type: 'text',
      text: { body: message }
    };

    console.log(`[WhatsApp Payload -> ${to}]:`, payload);

    /* Uncomment below in a real environment
    const response = await fetch(`https://graph.facebook.com/v17.0/${sender}/messages`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      throw new Error(`WhatsApp API Error: ${response.statusText}`);
    }

    return await response.json();
    */

    return { success: true, mocked: true, message: "Successfully sent (mocked with config)" };
  } catch (error) {
    console.error('Failed to send WhatsApp message:', error);
    throw error;
  }
}

export async function sendWhatsAppOTP(to: string, otp: string) {
  const message = `Your WHIZPOINT verification code is: ${otp}. It will expire in 5 minutes.`;
  return sendWhatsAppMessage(to, message);
}
