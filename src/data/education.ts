// Education. Same source as the primary project (Profile.pdf).

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  start: string;
  end: string;
  datePrecision: 'month' | 'year';
  status: 'in-progress' | 'completed';
  coursework?: string[];
  note?: string;
}

export const education: Education[] = [
  {
    id: 'harrisburg-phd',
    institution: 'Harrisburg University of Science and Technology',
    degree: 'Doctor of Philosophy (PhD)',
    field: 'Data Science',
    start: 'Jan 2023',
    end: 'Dec 2027',
    datePrecision: 'month',
    status: 'in-progress',
  },
  {
    id: 'uncc-masters',
    institution: 'University of North Carolina at Charlotte',
    degree: "Master's degree",
    field: 'Data Science and Business Analytics',
    start: '2018',
    end: '2019',
    datePrecision: 'year',
    status: 'completed',
    coursework: [
      'Machine Learning',
      'Business Analytics',
      'Advanced Business Analytics',
      'Consumer Analytics',
      'Visual Analytics',
      'Big Data for Competitive Advantage',
      'Database Systems',
      'Knowledge Discovery in Databases',
      'Decision Modeling via Spreadsheets',
      'Innovation Analytics',
    ],
  },
  {
    id: 'mdu-be',
    institution: 'Maharishi Dayanand University',
    degree: 'Bachelor of Engineering (BE)',
    field: 'Information Technology',
    start: '2001',
    end: '2005',
    datePrecision: 'year',
    status: 'completed',
  },
];
