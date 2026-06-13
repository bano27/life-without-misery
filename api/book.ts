import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { name, email, phone, service, date, time, message } = req.body;

  if (!name || !email || !service || !date || !time) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const RESEND_API_KEY = process.env.RESEND_API_KEY || 're_bHg7E5wb_85gUN6JsjZqaVUvYWetRh6a1';

  try {
    // Send notification to business owner
    const ownerEmailRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Life Beyond Misery <onboarding@resend.dev>',
        to: ['ruthmureithi80@gmail.com'],
        subject: `📅 New Booking: ${name} — ${service}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1E; color: #ffffff; border-radius: 12px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #00C9A7, #0A0F1E); padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px;">Life Beyond Misery</h1>
              <p style="margin: 5px 0 0; color: #00C9A7;">New Appointment Booking</p>
            </div>
            <div style="padding: 30px;">
              <h2 style="color: #F4C430; margin-top: 0;">Booking Details</h2>
              <table style="width: 100%; border-collapse: collapse;">
                <tr><td style="padding: 8px 0; color: #aaa; width: 140px;">Client Name</td><td style="padding: 8px 0; color: #fff; font-weight: bold;">${name}</td></tr>
                <tr><td style="padding: 8px 0; color: #aaa;">Email</td><td style="padding: 8px 0; color: #fff;">${email}</td></tr>
                <tr><td style="padding: 8px 0; color: #aaa;">Phone</td><td style="padding: 8px 0; color: #fff;">${phone || 'Not provided'}</td></tr>
                <tr><td style="padding: 8px 0; color: #aaa;">Service</td><td style="padding: 8px 0; color: #00C9A7; font-weight: bold;">${service}</td></tr>
                <tr><td style="padding: 8px 0; color: #aaa;">Date</td><td style="padding: 8px 0; color: #fff;">${date}</td></tr>
                <tr><td style="padding: 8px 0; color: #aaa;">Time</td><td style="padding: 8px 0; color: #fff;">${time}</td></tr>
                ${message ? `<tr><td style="padding: 8px 0; color: #aaa; vertical-align: top;">Message</td><td style="padding: 8px 0; color: #fff;">${message}</td></tr>` : ''}
              </table>
            </div>
            <div style="background: #111827; padding: 20px; text-align: center;">
              <p style="margin: 0; color: #666; font-size: 13px;">Life Beyond Misery Consultation Services · Nairobi, Kenya</p>
            </div>
          </div>
        `,
      }),
    });

    // Send confirmation to client
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: 'Life Beyond Misery <onboarding@resend.dev>',
        to: [email],
        subject: '✅ Your Appointment is Confirmed — Life Beyond Misery',
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0A0F1E; color: #ffffff; border-radius: 12px; overflow: hidden;">
            <div style="background: linear-gradient(135deg, #00C9A7, #0A0F1E); padding: 30px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 24px;">Life Beyond Misery</h1>
              <p style="margin: 5px 0 0; color: #ffffff;">Your journey to healing begins here.</p>
            </div>
            <div style="padding: 30px;">
              <h2 style="color: #F4C430; margin-top: 0;">Hello, ${name}! 👋</h2>
              <p style="color: #ccc; line-height: 1.7;">Thank you for booking a consultation with us. We have received your appointment request and will reach out to confirm shortly.</p>
              <div style="background: #111827; border-left: 4px solid #00C9A7; border-radius: 8px; padding: 20px; margin: 20px 0;">
                <h3 style="color: #00C9A7; margin: 0 0 15px;">Your Booking Summary</h3>
                <p style="margin: 5px 0; color: #ccc;"><strong style="color: #fff;">Service:</strong> ${service}</p>
                <p style="margin: 5px 0; color: #ccc;"><strong style="color: #fff;">Date:</strong> ${date}</p>
                <p style="margin: 5px 0; color: #ccc;"><strong style="color: #fff;">Time:</strong> ${time}</p>
              </div>
              <p style="color: #ccc; line-height: 1.7;">If you need to make any changes or have questions, please contact us:</p>
              <p style="color: #00C9A7;">📧 ruthmureithi80@gmail.com<br/>📞 +254 723 250104</p>
              <blockquote style="border-left: 3px solid #F4C430; padding-left: 15px; margin: 25px 0; color: #F4C430; font-style: italic;">
                "You don't have to see the whole staircase, just take the first step." — Martin Luther King Jr.
              </blockquote>
              <p style="color: #aaa; font-size: 14px;">With warmth,<br/><strong style="color: #fff;">The Life Beyond Misery Team</strong></p>
            </div>
            <div style="background: #111827; padding: 20px; text-align: center;">
              <p style="margin: 0; color: #666; font-size: 13px;">Life Beyond Misery · Nairobi, Kenya · ruthmureithi80@gmail.com</p>
            </div>
          </div>
        `,
      }),
    });

    if (!ownerEmailRes.ok) {
      const err = await ownerEmailRes.json();
      console.error('Resend error:', err);
      return res.status(500).json({ error: 'Failed to send notification email', detail: err });
    }

    return res.status(200).json({ success: true, message: 'Booking confirmed! Check your email.' });
  } catch (error) {
    console.error('Booking error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}
