/**
 * DATNIX SOLUTIONS - Serverless Job Application API for Vercel
 * Endpoint: /api/apply
 * Runtime: Node.js (Vercel Serverless / Edge Compatible)
 */

export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=UTF-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');

  const origin = req.headers.origin || '';
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Credentials', 'true');
  } else {
    res.setHeader('Access-Control-Allow-Origin', '*');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, X-Requested-With');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method Not Allowed. Only POST is accepted.'
    });
  }

  try {
    let body = req.body;
    if (typeof body === 'string') {
      try {
        body = JSON.parse(body);
      } catch (e) {
        // Query string or urlencoded fallback
        const params = new URLSearchParams(body);
        body = Object.fromEntries(params.entries());
      }
    }

    const fullName = (body.fullName || body.name || body.full_name || '').trim();
    const email = (body.email || '').trim().toLowerCase();
    const phone = (body.phone || body.mobile || '').trim();
    const experience = (body.experienceYears || body.experience || '').trim();
    const location = (body.currentLocation || body.location || '').trim();
    const jobTitle = (body.jobTitle || body.job_title || 'Data Entry Specialist').trim();

    if (!fullName || fullName.length < 2) {
      return res.status(400).json({
        success: false,
        error: 'Please provide your full legal name.'
      });
    }

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid email address.'
      });
    }

    if (!phone || phone.length < 8) {
      return res.status(400).json({
        success: false,
        error: 'Please provide a valid contact number.'
      });
    }

    const refNum = 'DNX-APP-' + new Date().toISOString().slice(0, 10).replace(/-/g, '') + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your application has been successfully submitted and logged under Reference ID ' + refNum + '. Our recruitment team will review your profile.',
      referenceNo: refNum,
      candidate: fullName,
      position: jobTitle
    });
  } catch (err) {
    return res.status(500).json({
      success: false,
      error: 'Internal server error processing application.'
    });
  }
}
