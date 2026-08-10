// "Work" section — reframes specific initiatives already documented in
// roles.ts as standalone project cards (title / domain / description /
// tags), the way a portfolio's Work section usually reads. Nothing here is
// a new fact — every description traces back to a bullet in roles.ts;
// check there for the source role and full context.

export interface Project {
  id: string;
  title: string;
  domain: string;
  description: string;
  tags: string[];
  roleId: string; // cross-reference to roles.ts for the source role
}

export const projects: Project[] = [
  {
    id: 'vehicle-sales-forecasting',
    title: 'Vehicle Sales Forecasting',
    domain: 'Automotive · Mobility',
    description:
      'AutoTS-based forecasting pipeline on AWS predicting U.S. vehicle sales at national, state, make, and model levels — cut runtime from 2.5 hours to 20 minutes across all 52 makes, improving forecast error to under 8% for the top 10.',
    tags: ['python', 'autots', 'aws', 'time-series'],
    roleId: 'sp-global',
  },
  {
    id: 'benchmark-sales',
    title: 'Benchmark Sales (BMS)',
    domain: 'Automotive · Market Analytics',
    description:
      'Real-time sales benchmarking engine within the Market Scan 360 product, turning daily vehicle registration history into sales forecasts, market-share dashboards, and competitive insights for OEMs and dealers.',
    tags: ['aws', 'dashboards', 'market-scan-360'],
    roleId: 'sp-global',
  },
  {
    id: 'lender-name-standardization',
    title: 'Lender Name Standardization',
    domain: 'Data Quality · NLP',
    description:
      'Fine-tuned sentence-transformer models to standardize lender and institution names, increasing DMA-level data quality from 68% to 97.4%.',
    tags: ['nlp', 'sentence-transformers', 'python'],
    roleId: 'sp-global',
  },
  {
    id: 'finacle-banking',
    title: 'Finacle Banking Platform',
    domain: 'Banking · Financial Services',
    description:
      'Data analysis, mapping, and query optimization for Finacle, connecting JSP front-ends to backend data via SQL — improved customer satisfaction from 4/7 to 7/7 across major Asian banks.',
    tags: ['sql', 'jsp', 'finacle'],
    roleId: 'infosys-tech-analyst',
  },
];
