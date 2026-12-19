import { projects } from './profile.js';

const categories = {
  FDE: 'Forward Deployed Engineering (FDE)',
  GenAI: 'Generative AI',
  'ML / CV': 'Machine Learning',
  Analytics: 'Data Science',
  'Data Engineering': 'Data Engineering',
};

const evidence = {
  'fitness-agent': ['User-entered profile, meals, workouts and activity records, plus optional USDA FoodData Central search.', 'Test database services, meal snapshot preservation, nutrient completeness, calculation logic and backup recovery with controlled fixtures.', 'Continue validating the interface and extend cross-device access, reporting and rule-based coaching.'],
  clausebreaker: ['User-provided lease PDF or DOCX and curated statutory summaries for New York and California.', 'Assess retrieval and citation quality separately with a known clause, a missing-clause query and each supported jurisdiction.', 'Expand the statutory corpus and add a reproducible citation evaluation set.'],
  sparkshelf: ['Public Amazon Books Reviews dataset from Kaggle.', 'The repository names accuracy, RMSE, MAE and R². Reproduce its runs with a documented split and clearly defined labels.', 'Pin the Compose services and notebook environment, and add a small reproducible data fixture.'],
  'superr-selector': ['Six organizer-supplied IPL and T20I CSV files.', 'Use only matches before each delivery when computing expectations. Stress-test pressure thresholds, weights and sample requirements.', 'Validate the candidate scores on held-out seasons and compare players with their own normal-pressure baselines.'],
  cinematchdb: ['Netflix Dataset Latest 2021 and the repository’s derived CSV tables.', 'Compare query plans with and without indexes on an identical local database. Verify joins and expected results with controlled fixtures.', 'Add a scripted load order, query plan examples and a reproducible demo.'],
  'vehicle-counter': ['User-uploaded video frames, analyzed with pretrained YOLOv5s.', 'Compare detections and class totals against hand-annotated frames before assessing trajectory-level counts.', 'Track unique vehicles across frames and add an annotated validation clip.'],
  stockscope: ['The existing portfolio describes SEC EDGAR, FRED and market data APIs.', 'A reproducible sentiment or retrieval benchmark would require shareable test splits, labels and implementation artifacts.', 'Publish a public sample pipeline, configuration example and evaluation protocol when available.'],
};

export const stack = [
  ['AI & Generative AI','Grounded language applications, document retrieval and financial NLP.','LangChain,FAISS,pgvector,Gemini,FinBERT'],
  ['Machine Learning','Model training, evaluation and feature pipelines for vision and structured data.','PyTorch,scikit-learn,OpenCV'],
  ['Data Engineering','Reliable ingestion, schema validation, ETL and relational data modeling.','Python,SQL,PostgreSQL,PySpark,Hadoop'],
  ['Data Science & Analytics','Exploratory analysis, time series, anomaly detection and decision support.','pandas,NumPy,R,Power BI,Tableau'],
  ['Geospatial Analytics','Spatial integration, geodatabase reconciliation and infrastructure asset analysis.','ArcGIS Pro,GIS,SQL'],
  ['Cloud & Deployment','Containerized applications, APIs and reproducible project environments.','Docker,AWS,FastAPI,Streamlit,GitHub'],
];

export const principles = [
  ['Reliability','Make workflows reproducible and give processing failures a clear recovery path.'],
  ['Scalability','Design ingestion and computation around realistic data volumes and workloads.'],
  ['Practical AI','Choose models based on the task, data and cost of errors.'],
  ['Data quality','Validate schema, provenance and relationships before downstream processing.'],
  ['Continuous improvement','Use experiments and observed failures to decide what to improve next.'],
];

export const approach = [
  ['Define the problem','Capture requirements, constraints and observable success criteria.'],
  ['Understand the data','Inspect provenance, scope, bias and quality before selecting a method.'],
  ['Build the system','Choose maintainable components and define boundaries between them.'],
  ['Evaluate the result','Compare against baselines and investigate where the system fails.'],
  ['Prepare for operation','Document configuration, validation and monitoring appropriate to the project.'],
];

const research = {
  id:'ultrasound-reconstruction', sign:'Ultrasound Reconstruction', title:'Sparse-array ultrasound reconstruction', category:'Research',
  status:'Volunteer research', tech:['PyTorch','HDF5','NumPy','DAS beamforming'], image:'ultrasound-reconstruction',
  coverNote:'Illustrative artwork, not experimental ultrasound output.',
  desc:'Gap-filling CNN for recovering missing RF/IQ channels before ultrasound beamforming.',
  problem:'Sparse arrays can reduce sampling requirements while leaving missing channels that degrade reconstruction.',
  solution:'Preprocess and partition RF/IQ data, predict missing channels with a CNN and reconstruct images with delay-and-sum beamforming.',
  steps:['RF/IQ dataset ingestion','HDF5 preprocessing and partitioning','Gap-filling CNN','Delay-and-sum beamforming','SSIM and DSSIM evaluation'],
  challenge:'Keep preprocessing, training and the sparse-array baseline comparable.',
  result:'The public résumé reports mean SSIM of 0.967 versus 0.516 for the sparse-array baseline.',
  limitation:'The result is from volunteer research. Data and model artifacts were not provided for independent reproduction.',
  source:'Existing portfolio and November 29 résumé describing SMILE Lab volunteer research.',
  evaluation:'Compare reconstructed output to the sparse-array baseline using validation DSSIM and mean SSIM.',
  future:'Document reproducible split definitions and evaluate additional acquisition settings when shareable data is available.',
};

export const allProjects = [...projects.map(project => {
  const [source,evaluation,future] = evidence[project.id] || [];
  return {
    ...project,
    category: ['covid-geospatial','grace-groundwater'].includes(project.id) ? 'Geospatial Analytics' : categories[project.cat],
    sign:project.sign || project.title,
    source,evaluation,future,
  };
}),research];

export const selected = ['fitness-agent','clausebreaker','sparkshelf','ultrasound-reconstruction','vehicle-counter','cinematchdb','superr-selector','stockscope'].map(id=>allProjects.find(project=>project.id===id));
export const projectOrder = [...selected,...allProjects.filter(project=>!selected.includes(project))];
export const filters = ['All','Forward Deployed Engineering (FDE)','Generative AI','Machine Learning','Data Engineering','Data Science','Research','Geospatial Analytics'];
