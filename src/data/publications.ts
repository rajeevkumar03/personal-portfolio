// Publications. Same source as the primary project (Google Scholar profile
// https://scholar.google.com/citations?user=hoeGbzUAAAAJ&hl=en).
//
// Excluded: "Hands-On Machine Learning with Scikit-Learn and PyTorch" (A.
// Géron, O'Reilly) — likely a Scholar citation-graph mismatch, not
// Meetu's. See the primary project's data file for the full note.

export interface Publication {
  id: string;
  title: string;
  authors?: string;
  venue?: string;
  year: number;
  citations?: number;
  type: 'journal' | 'book-chapter' | 'edited-volume' | 'conference' | 'preprint' | 'unknown';
  url?: string;
  note?: string;
}

const SCHOLAR_URL = 'https://scholar.google.com/citations?user=hoeGbzUAAAAJ&hl=en';

export const publications: Publication[] = [
  {
    id: 'fake-news-nlp',
    title: 'Leveraging natural language processing and machine learning for efficient fake news detection',
    authors: 'N. Kumar, M. Malhotra, B. Aggarwal, D. Rai, G. Aggarwal',
    year: 2023,
    citations: 31,
    type: 'journal',
    url: SCHOLAR_URL,
  },
  {
    id: 'cyberbullying-digital-age',
    title: 'Cyber bullying in the digital age: challenges, impact, and strategies for prevention',
    authors: 'R. Ghosh, M. Malhotra, N. Kumar',
    venue: 'Combating Cyberbullying with Generative AI (book chapter)',
    year: 2025,
    citations: 23,
    type: 'book-chapter',
    url: SCHOLAR_URL,
  },
  {
    id: 'heart-failure-admission',
    title: 'Admission prioritization of heart failure patients with multiple comorbidities',
    authors: 'R. Awasthy, M. Malhotra, S. L. Michael, N. Mark',
    venue: 'Frontiers',
    year: 2024,
    citations: 21,
    type: 'journal',
    url: SCHOLAR_URL,
  },
  {
    id: 'ai-powered-harmony',
    title: 'AI-powered harmony: Pioneering safer social platforms',
    authors: 'M. Malhotra, R. Ghosh, N. Kumar',
    venue: 'Combating Cyberbullying with Generative AI (book chapter)',
    year: 2025,
    citations: 10,
    type: 'book-chapter',
    url: SCHOLAR_URL,
  },
  {
    id: 'ga-agn-lung-cancer',
    title: 'GA-AGN: A generative adversarial network and attention gated network model for enhanced lung cancer detection using chest CT scans',
    authors: 'S. Joseph, H. Joshi, M. Malhotra, S. Fathima, M. Wagh, K. Kulkarni, S. Singh, et al.',
    venue: 'EngMedicine',
    year: 2025,
    citations: 8,
    type: 'journal',
    url: SCHOLAR_URL,
  },
  {
    id: 'sentiment-distributed-systems',
    title: 'Bridging emotions and architecture: Sentiment analysis in modern distributed systems',
    authors: 'M. Shah, A. V. Hazarika, M. Malhotra, S. C. Patil, J. Mohanty',
    venue: 'International Conference on Advancements in Smart, Secure and Intelligent Systems',
    year: 2025,
    citations: 6,
    type: 'conference',
    url: SCHOLAR_URL,
  },
  {
    id: 'combating-cyberbullying-genai-volume',
    title: 'Combating Cyberbullying with Generative AI',
    authors: 'C. Reddy, K. Kumar, M. Malhotra, M. Ouaissa, M. M. Hanafiah, M. Shuaib (eds.)',
    venue: 'IGI Global',
    year: 2025,
    citations: 3,
    type: 'edited-volume',
    url: SCHOLAR_URL,
    note: 'Edited volume — two of its chapters are separate entries above.',
  },
  {
    id: 'calibration-gap-llm',
    title: 'The Calibration Gap: Model-Specific Confidence Thresholds for Reliable Customer Service LLMs',
    authors: 'N. Kumar, M. Malhotra, R. Kumar',
    venue: 'OITS International Conference on Information Technology (OCIT)',
    year: 2026,
    citations: 2,
    type: 'conference',
    url: SCHOLAR_URL,
  },
  {
    id: 'quicksilver-llm-inference',
    title: 'QuickSilver: Speeding up LLM Inference through Dynamic Token Halting, KV Skipping, Contextual Token Fusion, and Adaptive Matryoshka Quantization',
    authors: 'D. Khanna, A. K. Guru, S. Sridhar, Z. Ahmed, R. Bahirwani, M. Malhotra, V. Jain, et al.',
    venue: 'arXiv preprint',
    year: 2025,
    citations: 1,
    type: 'preprint',
    url: SCHOLAR_URL,
  },
  {
    id: 'decoding-machine-learning',
    title: 'Decoding Machine Learning: Understanding algorithms through math and Python implementation',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
  {
    id: 'ai-and-machine-learning',
    title: 'AI and Machine Learning',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'Title as listed on Scholar is generic — confirm venue/author list.',
  },
  {
    id: 'sepsis-risk-embedded',
    title: 'Multimodal Deep Learning for Real-Time Sepsis Risk Classification on Embedded Systems',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
  {
    id: 'ai-driven-environmental-decision',
    title: 'AI-Driven Data Analytics for Environmental Decision-Making',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
  {
    id: 'ai-environmental-monitoring',
    title: 'AI Innovations Transforming Environmental Monitoring',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
  {
    id: 'ecocycleai',
    title: 'EcoCycleAI: A Deep Learning Framework for Intelligent and Edge-Optimized Waste Classification',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
  {
    id: 'supply-chain-management',
    title: 'Revolutionizing Supply Chain Management: Emerging Trends and Strategies for the Future',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
  {
    id: 'carbon-footprint-cloud',
    title: 'Carbon Footprint Reduction with AI in Cloud Data Centers',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
  {
    id: 'debugging-to-generative-defect-detection',
    title: 'From Traditional Debugging to Generative Intelligence in the Evolution of Defect Detection With LLMs',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
  {
    id: 'deploying-scaling-defect-detection',
    title: 'Deploying and Scaling Defect Detection Models',
    year: 2026,
    type: 'unknown',
    url: SCHOLAR_URL,
    note: 'No author list or venue visible on Scholar — confirm before publishing.',
  },
];

export const scholarMetrics = {
  totalCitations: 108,
  hIndex: 6,
  i10Index: 4,
  profileUrl: SCHOLAR_URL,
};
