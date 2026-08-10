// Skills. Same source as the primary project (Profile.pdf).

export interface SkillGroup {
  group: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    group: 'Languages',
    items: ['Python', 'R', 'SQL'],
  },
  {
    group: 'Python libraries',
    items: ['NumPy', 'Scikit-learn', 'SciPy', 'Pandas', 'Keras', 'SpaCy', 'Streamlit'],
  },
  {
    group: 'ML & data science',
    items: ['Natural Language Processing', 'Predictive Modeling', 'LLMs', 'Optimization Techniques'],
  },
  {
    group: 'Data visualization',
    items: ['Matplotlib', 'Seaborn'],
  },
  {
    group: 'AWS',
    items: ['SageMaker', 'Lambda', 'EventBridge', 'CloudTrail', 'EC2'],
  },
  {
    group: 'Tools & practices',
    items: ['Jupyter', 'JIRA', 'Confluence', 'Azure DevOps', 'GitLab', 'Agile/Scrum'],
  },
];
