export const catalog = {
  "projects": [
    {
      "title": "AI Fitness Agent",
      "cat": "FDE",
      "tag": "In development",
      "desc": "Personal fitness and nutrition platform combining meal logging, workout tracking and deterministic progress analytics.",
      "tech": [
        "Python",
        "SQLite",
        "Streamlit",
        "USDA FoodData Central",
        "SQLAlchemy"
      ],
      "steps": [
        "Profile and targets",
        "Food lookup and meal logging",
        "Workout and activity tracking",
        "SQLite persistence",
        "Progress analytics"
      ],
      "detail": "A local-first, single-user prototype with structured fitness data and deterministic calculations, designed to avoid paid AI dependencies.",
      "repo": "Fitness-Agent",
      "id": "fitness-agent"
    },
    {
      "title": "AI-Powered Financial Intelligence & Equity Research",
      "cat": "GenAI",
      "tag": "In development",
      "desc": "Six-layer financial intelligence platform combining automated market ingestion, semantic retrieval, sentiment analysis and explainable equity valuation.",
      "tech": [
        "Python",
        "PostgreSQL",
        "pgvector",
        "AWS S3",
        "FinBERT",
        "FastAPI",
        "Streamlit",
        "Docker"
      ],
      "steps": [
        "SEC EDGAR / FRED / market APIs",
        "Bronze-Silver-Gold storage",
        "NLP & retrieval",
        "Valuation & risk",
        "API / dashboard"
      ],
      "repo": "StockScope",
      "detail": "Architecture combines incremental ingestion, persistent analytical snapshots, financial NLP and valuation methods (DCF, P/E, PEG and peer benchmarking). The Resume describes a 1M-record / 500+ equity scale and a target of 85%+ sentiment F1; the project remains in development. Targets are not independently verified production results.",
      "id": "stockscope"
    },
    {
      "title": "Rajasthan Royals - SupeRR Selector",
      "cat": "Analytics",
      "tag": "Hackathon · Nov 2026",
      "desc": "Pressure reliability rankings and IPL 2027 auction-fit recommendations using 193,287 valid deliveries and six organizer datasets.",
      "tech": [
        "Python",
        "Statistical modeling",
        "Sports analytics"
      ],
      "steps": [
        "Six datasets",
        "Pre-ball pressure",
        "Contextual expectations",
        "Shrinkage & robustness",
        "Squad fit"
      ],
      "detail": "Ranked 10 batters and 10 bowlers using context-adjusted performance, sample shrinkage and sensitivity analysis. The 2027 auction pool is conditional; no competition placement is claimed.",
      "repo": "Rajasthan_Royals_Team-Analysis_Hackathon",
      "anchor": "#hackathon",
      "id": "superr-selector"
    },
    {
      "title": "ClauseBreaker - Student Lease Break Advisor",
      "cat": "GenAI",
      "tag": "RAG application",
      "desc": "Citation-grounded legal assistant for comparing lease clauses with state-specific tenant laws.",
      "tech": [
        "Gemini",
        "LangChain",
        "FAISS",
        "Streamlit"
      ],
      "steps": [
        "Lease upload",
        "Chunk & embed",
        "Dual vector retrieval",
        "Grounded answer"
      ],
      "detail": "Separates lease documents and statutory sources into retrieval stores, uses rate-limit-aware batching and asks the model to abstain when evidence is insufficient. Educational information, not legal advice.",
      "repo": "ClauseBreaker",
      "id": "clausebreaker"
    },
    {
      "title": "Generative Model Benchmarking",
      "cat": "GenAI",
      "desc": "Comparative experimentation with GANs, VAEs and diffusion models.",
      "tech": [
        "GAN",
        "VAE",
        "Diffusion"
      ],
      "repo": "Benchmarking-GenAI-Models-GANs-VAEs-and-Diffusion-Models",
      "id": "generative-benchmark"
    },
    {
      "title": "Amazon Book Review Big Data Pipeline",
      "cat": "Data Engineering",
      "desc": "Distributed ingestion, transformation and analysis of Amazon book reviews.",
      "tech": [
        "Hadoop",
        "PySpark",
        "Python"
      ],
      "repo": "An-End-to-End-Big-Data-Pipeline-for-Amazon-Book-Reviews-using-Hadoop-and-Spark",
      "id": "sparkshelf"
    },
    {
      "title": "FlowCount — Vehicle Detection & Counting",
      "cat": "ML / CV",
      "desc": "Computer vision application for detecting and counting traffic vehicles.",
      "tech": [
        "Computer vision",
        "Python"
      ],
      "repo": "Real-Time-Vehicle-Counting-App",
      "id": "vehicle-counter"
    },
    {
      "title": "Optimized Bulk Stock Selling Strategies",
      "cat": "Analytics",
      "desc": "Machine learning and quantitative analysis for stock-selling strategies.",
      "tech": [
        "Time series",
        "Machine learning"
      ],
      "repo": "Stock_Selling_Strategies_for_Bulk_Stock_Sales/tree/main",
      "id": "stock-selling"
    },
    {
      "title": "Handwritten Digit Classification",
      "cat": "ML / CV",
      "desc": "Machine learning for classifying handwritten digits.",
      "tech": [
        "Classification",
        "Machine learning"
      ],
      "repo": "Digit-Classification-Handwritten-using-Machine-learning",
      "id": "digit-classification"
    },
    {
      "title": "CineMatchDB - Movie Recommendations",
      "cat": "Data Engineering",
      "desc": "Relational data modeling and personalized movie recommendation workflows.",
      "tech": [
        "PostgreSQL",
        "SQL"
      ],
      "repo": "CineMatchDB-Personalized-Movie-Recommendations-with-PostgreSQL",
      "id": "cinematchdb"
    },
    {
      "title": "DelayScope - US Flight Delays",
      "cat": "Analytics",
      "desc": "Data-driven analysis and forecasting of U.S. flight delays.",
      "tech": [
        "Forecasting",
        "Analytics"
      ],
      "repo": "DelayScope-Data-Driven-Analysis-Forecasting-of-U.S.-Flight-Delays",
      "id": "delayscope"
    },
    {
      "title": "Customer Churn Prediction",
      "cat": "ML / CV",
      "desc": "End-to-end machine learning application for churn prediction.",
      "tech": [
        "Machine learning",
        "Classification"
      ],
      "repo": "End-to-End-ML-Project/tree/main/churnapp",
      "id": "customer-churn"
    },
    {
      "title": "Text Summarizer",
      "cat": "GenAI",
      "desc": "Deep learning application for text summarization.",
      "tech": [
        "NLP",
        "Deep learning"
      ],
      "repo": "Text-Summariser-Project",
      "id": "text-summarizer"
    },
    {
      "title": "COVID-19 Geospatial Analysis",
      "cat": "Analytics",
      "desc": "Geospatial exploration of the spread of COVID-19.",
      "tech": [
        "GIS",
        "Spatial analysis"
      ],
      "repo": "Analysis-of-covid-19-Geospatial-Data-Science",
      "id": "covid-geospatial"
    },
    {
      "title": "Groundwater Change with GRACE",
      "cat": "Analytics",
      "desc": "Satellite-based time-series analysis of groundwater changes.",
      "tech": [
        "Time series",
        "Remote sensing"
      ],
      "repo": "Time-series-analysis-of-groundwater-change-using-GRACE",
      "id": "grace-groundwater"
    }
  ],
  "skills": {
    "AI & Generative AI": [
      "LLMs",
      "RAG",
      "LangChain",
      "Gemini",
      "FinBERT",
      "FAISS",
      "pgvector",
      "Hugging Face"
    ],
    "Machine Learning": [
      "PyTorch",
      "scikit-learn",
      "CNNs",
      "OpenCV",
      "Feature engineering",
      "Model evaluation",
      "Time series"
    ],
    "Data Engineering": [
      "Python",
      "SQL",
      "R",
      "Pandas",
      "NumPy",
      "ETL",
      "REST APIs",
      "PySpark",
      "Hadoop",
      "Kafka"
    ],
    "Cloud & Backend": [
      "AWS",
      "S3",
      "Redshift",
      "Docker",
      "FastAPI",
      "Streamlit",
      "Git / GitHub"
    ],
    "Databases": [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Vector search",
      "Relational modeling"
    ],
    "Analytics & GIS": [
      "Power BI",
      "Tableau",
      "ArcGIS Pro",
      "Statistical modeling",
      "Data visualization",
      "Spatial analysis"
    ]
  }
};
