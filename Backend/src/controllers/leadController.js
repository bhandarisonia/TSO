import Lead from '../models/Lead.js';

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
      ].includes(source)
        ? source
        : 'lead-form',
    });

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
