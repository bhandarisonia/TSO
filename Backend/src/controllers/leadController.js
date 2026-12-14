import Lead from '../models/Lead.js';

async function notifyWhatsAppLead(lead) {
  const webhookUrl = String(process.env.WHATSAPP_WEBHOOK_URL || '').trim();
  const cloudToken = String(process.env.WHATSAPP_CLOUD_TOKEN || '').trim();
  const phoneNumberId = String(process.env.WHATSAPP_PHONE_NUMBER_ID || '').trim();
  const recipient = String(process.env.WHATSAPP_NOTIFY_TO || '919560952733').replace(/\D/g, '');

  const lines = [
    `New TSO Lead (${lead.source})`,
    `Name: ${lead.name}`,
    `Phone: ${lead.phone}`,
    lead.email ? `Email: ${lead.email}` : null,
    `Course: ${lead.course}`,
    `Mode: ${lead.mode}`,
    lead.topic ? `Topic: ${lead.topic}` : null,
    lead.stage ? `Stage: ${lead.stage}` : null,
    lead.message ? `Message: ${lead.message}` : null,
  ].filter(Boolean);
  const textBody = lines.join('\n');

  if (webhookUrl) {
    try {
      await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lead: {
            id: lead._id,
            name: lead.name,
            phone: lead.phone,
            email: lead.email,
            course: lead.course,
            mode: lead.mode,
            source: lead.source,
            createdAt: lead.createdAt,
          },
          message: textBody,
        }),
        signal: AbortSignal.timeout(4000),
      });
    } catch (err) {
      console.error('WhatsApp webhook notification failed:', err.message);
    }
  }

  if (cloudToken && phoneNumberId && recipient) {
    try {
      await fetch(`https://graph.facebook.com/v21.0/${phoneNumberId}/messages`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${cloudToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messaging_product: 'whatsapp',
          to: recipient,
          type: 'text',
          text: { body: textBody },
        }),
        signal: AbortSignal.timeout(4000),
      });
    } catch (err) {
      console.error('WhatsApp Cloud API notification failed:', err.message);
    }
  }
}

export async function createPublicLead(req, res, next) {
  try {
    const { name, phone, email, course, mode, stage, topic, message, source } = req.body || {};

    const cleanName = String(name || '').trim();
    const cleanPhone = String(phone || '').trim();

    if (!cleanName) {
      return res.status(400).json({ success: false, message: 'Full name is required.' });
    }
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit phone or WhatsApp number.',
      });
    }

    const lead = await Lead.create({
      name: cleanName,
      phone: cleanPhone,
      email: String(email || '').trim(),
      course: String(course || 'General Enquiry').trim(),
      mode: String(mode || 'Online').trim(),
      stage: String(stage || '').trim(),
      topic: String(topic || '').trim(),
      message: String(message || '').trim(),
      source: [
        'lead-form',
        'contact-page',
        'career-guidance',
        'course-detail',
        'careers-page',
      ].includes(source)
        ? source
        : 'lead-form',
    });

    // Fire-and-forget optional server-side WhatsApp webhook / Cloud API notification
    void notifyWhatsAppLead(lead);

    return res.status(201).json({
      success: true,
      message: 'Enquiry received successfully.',
      lead: {
        id: lead._id,
        name: lead.name,
        course: lead.course,
        mode: lead.mode,
        status: lead.status,
      },
    });
  } catch (err) {
    return next(err);
  }
}
