export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  category: 'Skills' | 'Work';
  topic: string;
  family: 'aws' | 'udacity' | 'eshe' | 'work';
  date: string;
  kind: string;
  description: string;
  documentPath: string;
  credentialId?: string;
  verificationUrl?: string;
};

// Transcribed from the original documents. Course completion is not an exam certification.
export const certificates: Certificate[] = [
  {
    id: 'aws-cloud', title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS Training & Certification', category: 'Skills', topic: 'Cloud', family: 'aws',
    date: 'December 4, 2026', kind: 'Course completion',
    description: 'Completion of AWS Cloud Practitioner Essentials, awarded to Eyob Hailu. This is a training completion certificate, not the AWS Certified Cloud Practitioner exam credential.',
    documentPath: '/skill certificate/AWS Cloud Practitioner Essentials Certificate.pdf',
  },
  {
    id: 'udacity-programming', title: 'Programming Fundamentals',
    issuer: 'Udacity', category: 'Skills', topic: 'Programming', family: 'udacity',
    date: 'September 19, 2024', kind: 'Program completion',
    description: 'Verified Certificate of Nanodegree Program Completion for Programming Fundamentals, awarded to Eyob Hailu. Udacity provides a public confirmation link for this document.',
    documentPath: '/skill certificate/Learn the Latest Tech Skills; Advance Your Career _ Udacity.pdf',
    verificationUrl: 'https://www.udacity.com/certificate/e/94887d36-4b16-11ef-b3af-779d21721c1d',
  },
  {
    id: 'work-recommendation', title: 'Senior Full Stack Developer',
    issuer: 'E and B Business Consultancies', category: 'Work', topic: 'Work', family: 'work',
    date: 'March – August 2026', kind: 'Work recommendation',
    description: 'Signed recommendation for Senior Full Stack Developer work from March to August 2026. The letter describes contributions to a charity website, a car dealership platform, and a property management website, spanning interfaces, server logic, database design, and API integration. The letter’s printed issue date is 09/06/2026.',
    documentPath: '/work certificate/Eyob job certificate.pdf',
  },
  {
    id: 'eshe-study', title: 'How to Study Effectively',
    issuer: 'Ministry of Education · e-SHE', category: 'Skills', topic: 'Learning', family: 'eshe',
    date: 'November 13, 2024', kind: 'Certificate of achievement',
    description: 'Awarded to Eyob Hailu Kebede for completing and receiving a passing grade in CE101 / SS 6: How to Study Effectively.',
    credentialId: '51907fca330d40e3b25f4a6532149704',
    documentPath: '/skill certificate/e-SHE CE101 Certificate _ e-SHE Online Learning how to study effectively.pdf',
  },
  {
    id: 'eshe-resources', title: 'How to Evaluate Resources',
    issuer: 'Ministry of Education · e-SHE', category: 'Skills', topic: 'Learning', family: 'eshe',
    date: 'November 13, 2024', kind: 'Certificate of achievement',
    description: 'Awarded to Eyob Hailu Kebede for completing and receiving a passing grade in CE102 / SS 5: How to Evaluate Resources.',
    credentialId: 'c89c0de72fe14a98a838765abe3e3c2e',
    documentPath: '/skill certificate/e-SHE CE102 Certificate _ e-SHE Online Learning how to evaluate resources.pdf',
  },
  {
    id: 'eshe-goals', title: 'Set Goals to Manage Your Time',
    issuer: 'Ministry of Education · e-SHE', category: 'Skills', topic: 'Learning', family: 'eshe',
    date: 'November 13, 2024', kind: 'Certificate of achievement',
    description: 'Awarded to Eyob Hailu Kebede for completing and receiving a passing grade in CE104: Set Goals to Manage Your Time.',
    credentialId: '7c2b0c6c56d0455482bdffe77692a556',
    documentPath: '/skill certificate/e-SHE CE104 Certificate _ e-SHE Online Learning set goals to manage your time.pdf',
  },
  {
    id: 'eshe-safety', title: 'Keeping Yourself Safe Online',
    issuer: 'Ministry of Education · e-SHE', category: 'Skills', topic: 'Learning', family: 'eshe',
    date: 'November 13, 2024', kind: 'Certificate of achievement',
    description: 'Awarded to Eyob Hailu Kebede for completing and receiving a passing grade in CE106: Keeping Yourself Safe Online.',
    credentialId: '24c48094ad1744f0bbde1b748041f4ad',
    documentPath: '/skill certificate/e-SHE CE106 Certificate _ e-SHE Online Learning keeping yourself safe online.pdf',
  },
  {
    id: 'eshe-integrity', title: 'Academic Integrity',
    issuer: 'Ministry of Education · e-SHE', category: 'Skills', topic: 'Learning', family: 'eshe',
    date: 'November 13, 2024', kind: 'Certificate of achievement',
    description: 'Awarded to Eyob Hailu Kebede for completing and receiving a passing grade in CE105 / SS 3: Academic Integrity.',
    credentialId: 'fbd21e0b3532431390b50eaf99c5146d',
    documentPath: '/skill certificate/e-SHE CE105 Certificate _ e-SHE Online Learning academic integrity.pdf',
  },
  {
    id: 'eshe-online', title: 'Strategies for Successful Online Learning',
    issuer: 'Ministry of Education · e-SHE', category: 'Skills', topic: 'Learning', family: 'eshe',
    date: 'November 13, 2024', kind: 'Certificate of achievement',
    description: 'Awarded to Eyob Hailu Kebede for completing and receiving a passing grade in DS201: Strategies for Successful Online Learning.',
    credentialId: 'd3db794c47684b81b72eda752afb5b54',
    documentPath: '/skill certificate/e-SHE DS201 Certificate _ e-SHE Online Learning Strategies for successful online learning.pdf',
  },
  {
    id: 'eshe-course', title: 'How to Take a Course',
    issuer: 'Ministry of Education · e-SHE', category: 'Skills', topic: 'Learning', family: 'eshe',
    date: 'November 13, 2024', kind: 'Certificate of achievement',
    description: 'Awarded to Eyob Hailu Kebede for completing and receiving a passing grade in OEX100 / SS 1: How to Take a Course.',
    credentialId: '8514b9a310f44ee2998ddc14adb4b873',
    documentPath: '/skill certificate/e-SHE OEX100 Certificate _ e-SHE Online Learning how to take a course.pdf',
  },
];

export const certificatePdfUrl = (certificate: Certificate) =>
  certificate.documentPath.split('/').map(encodeURIComponent).join('/');

export const certificateImage = (certificate: Certificate, size: 'thumb' | 'preview' = 'thumb') =>
  `/certificates/${certificate.id}-${size}.webp`;
