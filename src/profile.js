import { catalog } from './catalog.js';

export const profile = {
  name: 'Lokesh Kanna Rajaram',
  headline: 'AI Engineer · Machine Learning Engineer · Data Scientist',
  tagline: 'Building intelligent systems, scalable data pipelines and practical AI solutions.',
  location: 'Houston, Texas',
  email: 'rajaramlokeshkanna@gmail.com',
  github: 'https://github.com/Lokeshkanna7',
  linkedin: 'https://www.linkedin.com/in/lokeshkannarajaram/',
  leetcode: 'https://leetcode.com/u/lokesh-kanna/',
  kaggle: 'https://www.kaggle.com/lokeshkannar',
  site: 'https://lokeshkanna7.github.io/Lokesh-kanna-rajaram/',
  resume: 'assets/resume/Lokesh-Kanna-Rajaram-AI-Data.pdf',
  portrait: 'assets/portrait.webp',
  bio: 'I build systems that connect reliable data ingestion and validation with useful models and applications. My work spans infrastructure analytics, biomedical deep learning, manufacturing computer vision and generative AI.',
};

export const experience = [
  { title: 'Data Analyst', logo: 'assets/experience/city-of-houston.jpg', affiliation: 'Supporting City of Houston infrastructure and wastewater operations', dates: 'Mar 2026 – Present', stack: ['Python','SQL','REST APIs','Power BI','ArcGIS Pro'], points: [
    'Built Python ETL across 500+ MACP inspection databases with relational key mapping, referential integrity checks and structured logging, reducing manual consolidation time by 90%.',
    'Integrated and validated 2M+ operational, financial and geospatial records. Used ArcGIS Pro and geodatabase reconciliation to identify 200+ asset discrepancies.',
    'Automated biweekly anomaly detection across 100,000+ inspection records, reducing manual assessment time by 85%.',
    'Developed Power BI dashboards and reconciliation workflows supporting oversight of $10M in expenditures and 500+ miles of infrastructure.',
  ] },
  { title: 'Research Scientist', logo: 'assets/experience/university-at-buffalo.png', affiliation: 'University at Buffalo · SMILE Lab', dates: 'Dec 2025 – Sep 2026', stack: ['PyTorch','CNN','HDF5','Signal processing'], points: [
    'Built a GPU-accelerated workflow to ingest, preprocess and partition 540+ RF/IQ ultrasound datasets for sparse-array reconstruction.',
    'Trained a 21.4M-parameter gap-filling CNN. The résumé reports validation DSSIM of 0.0044 versus 0.0261 over 30 epochs and mean SSIM of 0.967 versus 0.516 for the sparse-array baseline.',
  ] },
  { title: 'Computer Vision Data Scientist Capstone', logo: 'assets/experience/nissha-medical-technologies.jpeg', affiliation: 'Nissha Medical Technologies · Buffalo, NY', dates: 'Aug – Dec 2025', stack: ['PyTorch','OpenCV','Docker'], points: [
    'Developed CNN visual inspection with PyTorch and OpenCV and analyzed production metadata to target data augmentation. The résumé reports a change in defect rates from 4% to 3%.',
    'Packaged the model with Docker for a pilot. The résumé reports a 20% reduction in downtime during pilot testing.',
  ] },
];

export const education = [
  { title: 'Master’s in Data Science', affiliation: 'University at Buffalo, SUNY', dates: 'Aug 2024 – Dec 2025', detail: 'Machine learning, statistics, data mining, computer vision, numerical computing and databases.' },
  { title: 'Bachelor’s in Geoinformatics', affiliation: 'Anna University', dates: 'Aug 2019 – May 2023', detail: 'Spatial analytics, geodatabases, satellite image processing and decision support.' },
];

export const credentials = [
  ['AWS Certified Cloud Practitioner', '', 'CLF-C02'],
  ['Informatica Cloud (IICS)', 'https://www.udemy.com/certificate/UC-caffc2ac-33a1-4934-8500-89128c675266/'],
  ['IBM Data Analysis with R', 'https://github.com/Lokeshkanna7/Certificates/blob/main/coursera%20certificates/data%20analysis%20with%20r.pdf'],
];

const details = {
  'fitness-agent': {
    sign: 'AI Fitness Agent', accent: '#d99a60', image: 'fitness-agent', status: 'In development',
    problem: 'Nutrition, training and activity records are often fragmented across separate tools, making longitudinal tracking difficult.',
    solution: 'Combine a Streamlit interface with SQLAlchemy and SQLite, integrate optional USDA food search and use deterministic calculations to summarize records.',
    challenge: 'Preserve historical nutrient snapshots, represent missing nutrient data explicitly and confirm changes before saving records.',
    result: 'The public repository documents an 18-table foundation, profile calculations, editable meal and workout records, activity and weight tracking, and a backup and restore test.',
    limitation: 'The published repository documents a local prototype through Phase 4. No LLM, wearable synchronization or production cloud service is claimed.',
  },
  stockscope: {
    sign: 'StockScope', accent: '#6ea4ff', art: 'market', status: 'In development',
    problem: 'Equity research involves combining fragmented filings, market data and analysis.',
    solution: 'The portfolio describes incremental ingestion, normalized financial snapshots and explainable valuation.',
    challenge: 'Retain source provenance and make ingestions safe to repeat.',
    result: 'The public repository contains a project title and license. The résumé describes evaluation results which cannot be reproduced from those files.',
    limitation: 'The workflow shown is the architecture described in the portfolio. Source and a runnable public demo are unavailable.',
  },
  clausebreaker: {
    sign: 'ClauseBreaker', accent: '#9e95ff', art: 'legal', status: 'Prototype',
    steps: ['PDF or DOCX and state summaries','Chunk and embed','Separate lease and statute FAISS indexes','Retrieve up to four lease and two statute chunks','Gemini 2.5 Flash answer'],
    image: 'clausebreaker', demo: 'https://clausebreaker.streamlit.app/',
    problem: 'Students need to compare lease clauses against the applicable state statutes.',
    solution: 'Parse PDFs or DOCX files and retrieve contract and statutory passages from separate FAISS stores before asking Gemini for citations.',
    challenge: 'Keep lease evidence separate from statute evidence and handle insufficient context and API limits.',
    result: 'The source implements retrieval from both indexes. The hosted demo may require Streamlit sign-in.',
    limitation: 'The prototype documents scope for New York and California. Responses are educational and require verification against original sources.',
  },
  'superr-selector': {
    sign: 'SupeRR Selector', accent: '#f0a6ba', art: 'cricket', status: 'Hackathon submission',
    problem: 'Identify players whose context-adjusted performance holds up under pressure.',
    solution: 'Score pre-delivery pressure, estimate historical expectations and rank players with sample shrinkage and sensitivity analysis.',
    challenge: 'Prevent look-ahead in historical expectations and handle small samples and role differences.',
    result: 'The report documents 193,287 valid deliveries, 60,233 high-pressure deliveries and two top-ten lists.',
    limitation: 'Auction availability is conditional. The score is a candidate model and has no independent predictive validation.',
  },
  sparkshelf: {
    sign: 'SparkShelf', accent: '#68ded7', art: 'pipeline', status: 'Course project', image: 'sparkshelf',
    problem: 'Process a large public book review corpus and explore text and rating patterns.',
    solution: 'Load review data into HDFS, clean it and use PySpark for feature extraction and modeling.',
    steps: ['Kaggle review data','Docker Hadoop / HDFS','PySpark cleaning and features','Sentiment, rating and review analysis'],
    challenge: 'Reproduce local distributed processing across Hadoop, Spark and notebook environments.',
    result: 'The repository documents classification and regression workflows with accuracy, RMSE, MAE and R² as evaluation metrics.',
    limitation: 'Review-helpfulness proxies do not establish fraud.',
  },
  cinematchdb: {
    sign: 'CineMatchDB', accent: '#78c6ff', art: 'pipeline', status: 'Database project', image: 'cinematchdb',
    problem: 'Support movie recommendations and exploration through structured relational data.',
    solution: 'Normalize movie, credit, genre and rating data in PostgreSQL and use joins and indexing for filtered recommendations.',
    steps: ['Netflix 2021 dataset','CSV imports','PostgreSQL BCNF schema','Indexed recommendation queries'],
    challenge: 'Handle many-to-many film credits and preserve data integrity across imports.',
    result: 'The public repository includes schema SQL, example queries and sample tables.',
    limitation: 'The README describes a prototype UI. The public tree provides SQL and data files.',
  },
  'vehicle-counter': {
    sign: 'FlowCount', accent: '#e6bf7f', image: 'flowcount', status: 'Demo application',
    coverNote: 'Illustrative artwork, not actual detection footage.',
    problem: 'Summarize vehicle classes from uploaded traffic video.',
    solution: 'Use Flask to accept videos and OpenCV to read frames. YOLOv5 provides detections for annotated output.',
    steps: ['Video upload','OpenCV frame decoding','YOLOv5 detections','Vehicle categories and annotated output'],
    challenge: 'Keep vehicle categories consistent across frames and handle input variation.',
    result: 'Public application code and an analysis notebook are available.',
    limitation: 'The application sums detections over sampled frames without tracking unique vehicles across frames. No counting accuracy benchmark is reported.',
  },
};

const covers = new Set(['generative-benchmark','digit-classification','delayscope']);
export const projects = catalog.projects.map(project => ({
  ...project,
  image: covers.has(project.id) ? project.id : undefined,
  ...details[project.id],
  url: `${profile.github}/${project.repo}`,
}));
export const skills = catalog.skills;
export const featured = ['fitness-agent','stockscope','clausebreaker','sparkshelf','superr-selector','cinematchdb','vehicle-counter'].map(id => projects.find(project => project.id === id));
