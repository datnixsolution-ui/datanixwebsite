/**
 * DATNIX SOLUTIONS - Serverless Jobs API for Vercel
 * Endpoint: /api/jobs
 * Runtime: Node.js (Vercel Serverless / Edge Compatible)
 */

const STATIC_JOBS = [
  {
    id: 1,
    title: 'Data Entry Operator (Fresher & Experienced)',
    slug: 'data-entry-operator-fresher-experienced',
    department: 'Data Entry Operations',
    location: 'Work From Home (WFH) / Remote (All India)',
    employment_type: 'Full-Time / WFH',
    experience_req: '0 - 2 Years (Freshers Welcome)',
    short_description: 'Accurate and high-speed alphanumeric data entry, form keying, master record updating, and spreadsheet data entry across client projects.',
    responsibilities: '• Key alphanumeric data from invoices, paper receipts, and scanned records into spreadsheets.\n• Achieve daily target output quotas while maintaining 98%+ character accuracy.\n• Perform initial self-audit checks against source documents prior to batch submission.\n• Comply strictly with enterprise client confidentiality, clean-desk, and NDA protocols.',
    required_skills: '• Typing speed of 30+ WPM with high accuracy.\n• Basic proficiency in Microsoft Excel, Google Sheets, and keyboard numerical entry.\n• High attention to detail and error spotting.\n• Freshers with good typing skills and basic computer literacy are encouraged to apply.',
    benefits: '• 100% Work From Home (WFH) with flexible shift arrangements.\n• Comprehensive remote onboarding and digital tools training provided.\n• Performance-linked monthly incentives and annual appraisals.'
  },
  {
    id: 2,
    title: 'Senior Data Entry Specialist (High-Volume & Speed)',
    slug: 'senior-data-entry-specialist',
    department: 'Data Entry Operations',
    location: 'Work From Home (WFH) / Remote (All India)',
    employment_type: 'Full-Time / WFH',
    experience_req: '2 - 4 Years',
    short_description: 'High-volume, rapid-turnaround batch data entry, complex tabulations, dual-screen comparison, and specialized customer database updating.',
    responsibilities: '• Transcribe complex alphanumeric records from multi-format source files into enterprise systems.\n• Execute dual-screen verification checks to ensure zero-defect output conformity (99.8% SLA).\n• Assist team supervisors in tracking hourly team productivity metrics and turnaround SLAs.\n• Flag ambiguous source records, formatting anomalies, and validation errors to project managers.',
    required_skills: '• Proven typing speed of 45+ WPM with 99%+ accuracy.\n• High proficiency in 10-key numeric keypad, keyboard shortcuts, and Excel functions.\n• Minimum 2 years of prior experience in international data entry / BPO operations.\n• Proven ability to handle high-volume repetitive tasks with steady focus.',
    benefits: '• Competitive salary package + high-performance bonuses.\n• Fast-track leadership progression to Remote Pod Lead.\n• Modern cloud workflow tools and continuous technical support.'
  },
  {
    id: 3,
    title: 'Multilingual Data Entry Executive (English & Regional)',
    slug: 'multilingual-data-entry-executive',
    department: 'Multilingual Operations',
    location: 'Work From Home (WFH) / Remote (All India)',
    employment_type: 'Full-Time / WFH',
    experience_req: '1 - 3 Years',
    short_description: 'Data entry and verification for multi-language documents, bilingual records, and regional Indian language datasets with Unicode standards.',
    responsibilities: '• Transcribe customer records, public registries, and surveys into English and regional Unicode text.\n• Verify transliteration accuracy and spelling consistency for names, addresses, and local terminology.\n• Key in alphanumeric IDs, phone numbers, and financial figures from multilingual forms.\n• Perform cross-check validation between English and vernacular language fields.',
    required_skills: '• Strong written English plus fluency in Hindi, Gujarati, or other regional languages.\n• Experience with Unicode keyboard layouts and bilingual data entry software.\n• Typing speed of 35+ WPM with meticulous character fidelity.\n• Prior experience in census, voter list, or multilingual banking data entry is a plus.',
    benefits: '• Multilingual skill allowance.\n• 100% remote working flexibility.\n• Supportive virtual team structure and weekly peer syncs.'
  },
  {
    id: 4,
    title: 'OCR & Document Conversion QC Associate',
    slug: 'ocr-document-conversion-qc-associate',
    department: 'Document Conversion Pod',
    location: 'Work From Home (WFH) / Remote (All India)',
    employment_type: 'Full-Time / WFH',
    experience_req: '1 - 3 Years',
    short_description: 'Quality audit, text proofing, and XML/ePUB tagging for high-resolution OCR conversion batches across English, Hindi, and Arabic.',
    responsibilities: '• Inspect automated OCR raw outputs side-by-side against original PDF and print scans.\n• Correct optical character misreads, broken ligature characters, and table layout defects.\n• Validate heading hierarchies, bullet formatting, footnotes, and XML/ePUB validation tags.\n• Sign off on zero-defect audit samples prior to final client delivery.',
    required_skills: '• Prior experience in document digitization, proofreading, or e-publishing production.\n• Familiarity with XML, HTML5 tags, and basic regex find-and-replace tools.\n• Meticulous reading comprehension and spotting minute character mismatches.\n• Ability to work against structured turnaround schedules with steady focus.',
    benefits: '• Technical training in automated OCR correction platforms.\n• Stable long-term remote role with steady volume.\n• Skill enhancement in digital conversion formats.'
  }
];

export default function handler(req, res) {
  res.setHeader('Content-Type', 'application/json; charset=UTF-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Cache-Control', 'public, max-age=600');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');

  if (req.method === 'OPTIONS') {
    return res.status(204).end();
  }

  return res.status(200).json({
    success: true,
    count: STATIC_JOBS.length,
    jobs: STATIC_JOBS
  });
}
