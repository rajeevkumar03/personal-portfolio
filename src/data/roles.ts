// Career history. Same source as the primary project (Profile.pdf LinkedIn
// export), recreated independently here.

export interface Role {
  id: string;
  organization: string;
  title: string;
  start: string; // "Mon YYYY"
  end: string; // "Mon YYYY" or "Present"
  location?: string;
  bullets: string[];
  hasQuantifiedResult: boolean;
  note?: string;
}

export const roles: Role[] = [
  {
    id: 'mobility-global',
    organization: 'Mobility Global',
    title: 'Data Analytics Principal (Data Scientist III)',
    start: 'Jul 2026',
    end: 'Present',
    bullets: [],
    hasQuantifiedResult: false,
    note: 'PDF lists no description for this role. TODO: ask Meetu for a summary of scope/impact.',
  },
  {
    id: 'sp-global',
    organization: 'S&P Global',
    title: 'Data Analytics Principal (Data Scientist III)',
    start: 'Mar 2022',
    end: 'Jul 2026',
    location: 'United States',
    bullets: [
      'Implemented and deployed large-scale forecasting engines predicting U.S. vehicle sales at national, state, make, and model levels, turning raw data into decision-ready insights for mobility stakeholders.',
      'Built an AutoTS-based forecasting pipeline on AWS that cut runtime from ~2.5 hours per make to ~20 minutes for all 52 makes, while improving forecast error to under 8% for the top 10 makes.',
      'Fine-tuned sentence-transformer models to standardize lender and institution names, increasing DMA-level data quality from 68% to 97.4%.',
      'Developed the Benchmark Sales (BMS) module, a real-time sales benchmarking engine within the Market Scan 360 product that turns daily vehicle registration history into sales forecasts, market-share dashboards, and competitive insights for OEMs and dealers.',
    ],
    hasQuantifiedResult: true,
  },
  {
    id: 'infosys-data-scientist',
    organization: 'Infosys',
    title: 'Data Scientist',
    start: 'Dec 2020',
    end: 'Dec 2021',
    location: 'Charlotte, NC',
    bullets: [],
    hasQuantifiedResult: false,
    note: 'PDF lists no description for this role. TODO: ask Meetu for a summary.',
  },
  {
    id: 'infosys-business-tech-analyst',
    organization: 'Infosys',
    title: 'Business Technology Analyst',
    start: 'Feb 2020',
    end: 'Dec 2020',
    bullets: [
      'Worked in the mortgage industry using Agile methodology (Jira) on a data science project covering advanced lead scoring, customer segmentation, and pattern detection in email text data (NLP).',
      'Presented technical results to the customer in business terms.',
    ],
    hasQuantifiedResult: false,
  },
  {
    id: 'uncc-ta',
    organization: 'University of North Carolina at Charlotte',
    title: 'Graduate Teaching Assistant',
    start: 'May 2019',
    end: 'Aug 2019',
    bullets: [],
    hasQuantifiedResult: false,
    note: 'PDF org name reads "university of North Carolina City center Charlotte" — normalized to UNC Charlotte. TODO: confirm this refers to the City Center campus. No description given.',
  },
  {
    id: 'tiaa',
    organization: 'TIAA',
    title: 'Data Science Associate',
    start: 'Jun 2019',
    end: 'Aug 2019',
    location: 'Charlotte, NC',
    bullets: [
      'Used NLTK, scikit-learn, NumPy, and pandas in Python to perform text analytics on unstructured log data, automating parts of the deployment process to reduce manual effort.',
    ],
    hasQuantifiedResult: false,
  },
  {
    id: 'infosys-tech-analyst',
    organization: 'Infosys Technologies',
    title: 'Technology Analyst',
    start: 'Jan 2011',
    end: 'Dec 2015',
    location: 'Chandigarh Area, India',
    bullets: [
      'Led multiple projects for Finacle (a banking product), including data analysis, data mapping, and query optimization — designing front-end GUIs in JSP and connecting them to backend data via SQL and UNIX scripting.',
      'Improved customer satisfaction (CSAT) score from 4/7 to 7/7 ("Customer Delight") by reorganizing and managing customer communications with major Asian banks, reducing turnaround time on product issues.',
      'Coordinated with teams across multiple international locations on online interfacing for a successful DBS Bank implementation.',
      'Analyzed and pulled data from an Oracle database using SQL to support e-banking in Finacle.',
      'Worked the full SDLC — requirements gathering, functional design, and sign-off with the bank’s IT team and business users.',
    ],
    hasQuantifiedResult: true,
  },
  {
    id: 'infosys-senior-swe',
    organization: 'Infosys Technologies',
    title: 'Senior Software Engineer',
    start: 'Jan 2009',
    end: 'Dec 2010',
    location: 'Chandigarh Area, India',
    bullets: [
      'Coordinated with teams across multiple international locations on online interfacing for a successful DBS Bank implementation.',
      'Customized Finacle using JSP, Java, and UNIX.',
      'Mentored an offshore team on Finacle customization, developing team members’ skills and performance.',
      'Published articles on Finacle customization and technical tooling to an internal knowledge-sharing portal.',
    ],
    hasQuantifiedResult: false,
    note: 'The last two bullets have no header of their own in the PDF (they sit between this role and the next). Attached here as the most likely fit — TODO: confirm with Meetu.',
  },
  {
    id: 'infosys-swe',
    organization: 'Infosys Technologies',
    title: 'Software Engineer',
    start: 'Dec 2006',
    end: 'Dec 2008',
    location: 'Chandigarh Area, India',
    bullets: [
      'Handled requirements with challenging business targets: system analysis, solution mapping, and functional design, signed off with the bank’s IT team and business users.',
    ],
    hasQuantifiedResult: false,
  },
  {
    id: 'wns',
    organization: 'WNS Global Services',
    title: 'Junior Analyst',
    start: 'Feb 2006',
    end: 'Dec 2006',
    location: 'India',
    bullets: [],
    hasQuantifiedResult: false,
    note: 'PDF lists no description for this role.',
  },
];
