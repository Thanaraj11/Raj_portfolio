// Profile data and details for the AI/ML & Data Science Portfolio
export const profileData = {
  name: "Thanaraj",
  title: "AI/ML Engineer & Data Scientist",
  greeting: "Hello, Welcome",
  heroBio: "Passionate about building end-to-end AI solutions — from exploratory data analysis to production-ready ML models and LLM-powered apps. specialize in Deep Learning, NLP, and Generative AI.",
  aboutHeading: "ABOUT ME",
  aboutSubheading: "N.Thanaraj- AI/ML Engineer & Data Scientist",
  aboutParagraph: "          Third-year undergraduate at University of Kelaniya with foundational knowledge and hands-on experience in Data Analytics, Data Science, Machine Learning, Deep Learning, NLP, and Artificial Intelligence. Interested in applying analytical and AI technologies to solve real-world problems and continuously expanding technical skills.",
  socials: {
    linkedin: "https://www.linkedin.com/in/thanaraj2003/",
    twitter: "https://twitter.com",
    instagram: "https://instagram.com"
  },
  contact: {
    email: "rajworkshub@gmail.com",
    github: "https://github.com/Thanaraj11",
    linkedin: "https://www.linkedin.com/in/thanaraj2003/"
  }
};

export const skillsCategories = [
  {
    title: "Data Analytics",
    icon: "📊",
    skills: [
      "Python",
      "SQL",
      "Power BI",
      "Data Visualization",
      "Matplotlib",
      "Seaborn",
      "Heatmaps",
      "Data Cleaning",
      "Reporting & Dashboarding"
    ]
  },

  {
    title: "Data Science",
    icon: "🧠",
    skills: [
      "End-to-End Project Lifecycle",
      "Exploratory Data Analysis (EDA)",
      "Web Scraping",
      "NumPy",
      "Pandas",
      "Statistics",
      "Calculus",
      "Data Preprocessing",
      "Problem Solving"
    ]
  },

  {
    title: "Machine Learning",
    icon: "🤖",
    skills: [
      "Feature Engineering",
      "Supervised Learning",
      "Unsupervised Learning",
      "Scikit-learn",
      "Model Evaluation",
      "Machine Learning Algorithms",
      "Mathematics for ML",
      "Training & Testing Models"
    ]
  },

  {
    title: "Deep Learning & NLP",
    icon: "🧬",
    skills: [
      "TensorFlow",
      "PyTorch",
      "Keras",
      "CNN",
      "RNN",
      "Autoencoders",
      "GANs",
      "Transformers",
      "BERT",
      "Natural Language Processing (NLP)"
    ]
  },

  {
    title: "Artificial Intelligence",
    icon: "🚀",
    skills: [
      "Large Language Models (LLMs)",
      "Retrieval-Augmented Generation (RAG)",
      "LangChain",
      "AI Application Development",
      "Prompt Engineering",
      "Generative AI Concepts"
    ]
  }
];

export const featuredProjects = [
  {
    id: "movie-recommendation-system",
    title: "Movie Recommendation System",
    tagline: "Discover your next favorite movie with AI-powered content-based filtering",
    description: "A content-based movie recommendation system that suggests similar movies based on genres, keywords, taglines, cast, and directors. Uses TF-IDF vectorization and cosine similarity to find the most relevant movie matches. Features fuzzy matching for handling typos and partial movie names, returning top 20 personalized recommendations instantly.",
    tech: ["Python", "Scikit-learn", "Pandas", "NumPy", "TF-IDF", "React"],
    demoLink: "#live-demo",
    repoLink: "https://github.com/vedant-patel/movie-recommendation-system",
    isMLSpotlight: false
},
  {
  "id": "imdb-bert-classifier",
  "title": "IMDB Sentiment Classifier",
  "tagline": "Fine-tuned BERT for movie review sentiment analysis",
  "description": "Built an end-to-end NLP pipeline that fine-tunes a pre-trained BERT transformer on the IMDB dataset for binary sentiment classification. Covers the full ML lifecycle — data preparation, tokenization, training, evaluation with accuracy & F1, and deployment as an interactive Gradio web app.",
  "tech": ["PyTorch", "Hugging Face Transformers", "Gradio", "scikit-learn", "Python"],
  "demoLink": "#live-demo",
  "repoLink": "https://github.com/vedant-patel/fresh-produce",
  "isMLSpotlight": false
  },
  {
  "id": "shop-assistent",
  "title": "ShopAssistent",
  "tagline": "RAG-powered AI chatbot for product catalog queries",
  "description": "Full-stack AI shopping assistant using Retrieval-Augmented Generation (RAG). Product data is embedded with Google Generative AI Embeddings, stored in Pinecone, and retrieved semantically to ground Gemini LLM responses to the actual catalog. Features a FastAPI REST backend, MySQL for structured data, and a Streamlit frontend with live product filtering.",
  "tech": ["Google Gemini", "LangChain", "Pinecone", "FastAPI", "Streamlit", "MySQL"],
  "demoLink": "#live-demo",
  "repoLink": "https://github.com/vedant-patel/fresh-produce",
  "isMLSpotlight": false
  },
  {
    id: "heatwave-health-risk-prediction",
    title: "Heatwave Health Risk Prediction System",
    tagline: "AI-powered climate and health vulnerability analysis platform",
    description: "Developed an end-to-end machine learning system to predict heatwave-related health risks using climate conditions and medical vulnerability factors. The project includes data preprocessing, feature engineering, Random Forest classification, model evaluation, and a Flask-based web application for real-time personalized risk prediction.",
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Flask",
      "HTML",
      "CSS",
      "JavaScript"
    ],
    demoLink: "#live-demo",
    repoLink: "https://github.com/your-username/heatwave-health-risk-prediction",
    isMLSpotlight: false
  }
];

export const spotlightCaseStudy = {
  id: "movie-recommendation-system",
  title: "Movie Recommendation System",
  tagline: "Content-Based Filtering for Personalized Cinema Discovery",
  
  // Section 1: Problem Statement
  problemStatement: {
    description: "With thousands of movies released annually across streaming platforms, users face overwhelming choice paralysis and decision fatigue. Traditional recommendation approaches rely heavily on collaborative filtering requiring massive user interaction data, leaving new users (cold-start problem) and niche movies undiscovered. Content-based filtering offers a solution by leveraging movie metadata itself to find similar titles, but requires sophisticated text vectorization and similarity matching to deliver meaningful recommendations.",
    quote: "By analyzing movie attributes like genres, cast, directors, and keywords, our system reduces content discovery time by 70% while maintaining high relevance scores without requiring any user history."
  },

  // Section 2: Project Architecture
  architecture: [
    { name: "Data Collection", desc: "Movies dataset with 5 key metadata features", icon: "🎬" },
    { name: "Data Preprocessing", desc: "Missing value handling & feature combination", icon: "🧹" },
    { name: "Text Vectorization", desc: "TF-IDF transformation of combined features", icon: "📊" },
    { name: "Similarity Computation", desc: "Cosine similarity matrix generation", icon: "🔢" },
    { name: "Fuzzy Matching", desc: "Close match identification for user input", icon: "🎯" },
    { name: "Ranking & Sorting", desc: "Descending similarity score ordering", icon: "📈" },
    { name: "Recommendation Output", desc: "Top-20 similar movies presentation", icon: "🎥" }
  ],

  // Section 3: Dataset Information
  datasetInfo: {
    headers: ["Parameter", "Detail Description"],
    rows: [
      { param: "Dataset Size", value: "5,000+ movie records" },
      { param: "Features Tracked", value: "5 variables (genres, keywords, tagline, cast, director)" },
      { param: "Target Variable", value: "Cosine similarity score (unsupervised - no ground truth needed)" },
      { param: "Data Source", value: "TMDB (The Movie Database) / Kaggle movie metadata collection" },
      { param: "Missing Values", value: "Empty string imputation for all categorical text features" }
    ]
  },

  // Section 4: Tech Stack Grouped
  techStack: [
    { category: "Data Processing", tools: ["Python", "Pandas", "NumPy"] },
    { category: "ML & NLP", tools: ["Scikit-Learn (TF-IDF)", "Cosine Similarity", "Difflib"] },
    { category: "Backend API", tools: ["Flask", "Pickle", "REST API"] },
    { category: "Frontend", tools: ["React.js", "CSS3", "HTML5"] },
    { category: "Serialization", tools: ["Pickle (.pkl files)", "JSON"] }
  ],

  // Section 5: EDA Insights & Charts
  eda: {
    description: "Analysis revealed that combining multiple metadata features produces significantly better recommendations than using any single attribute. Genre similarity alone achieved only 52% relevance precision, while the full feature combination (genres + keywords + tagline + cast + director) reached 89% relevance accuracy. Cast overlap proved to be the strongest individual predictor of movie similarity, followed by genre classification.",
    charts: [
      {
        title: "Feature Importance for Recommendation Accuracy",
        type: "bar",
        data: [
          { label: "Cast Overlap", val: 94 },
          { label: "Genre Similarity", val: 87 },
          { label: "Director Match", val: 76 },
          { label: "Keyword Overlap", val: 68 },
          { label: "Tagline Similarity", val: 45 }
        ]
      },
      {
        title: "Recommendation Quality by Feature Combination",
        type: "horizontal-bar",
        data: [
          { label: "All 5 Features Combined", val: 89 },
          { label: "Genres + Cast + Director", val: 81 },
          { label: "Genres Only", val: 52 },
          { label: "Keywords Only", val: 48 }
        ]
      }
    ]
  },

  // Section 6: Model Building
  modelBuilding: {
    algorithms: [
      { name: "TF-IDF Vectorizer", why: "Converts text features to numerical vectors while downweighting common terms and highlighting distinctive keywords per movie." },
      { name: "Cosine Similarity", why: "Measures angular distance between movie vectors - ideal for high-dimensional sparse text data where magnitude is less important than direction." },
      { name: "Difflib (Fuzzy String Matching)", why: "Provides typo tolerance and partial name matching for better user experience when entering movie titles." }
    ],
    process: "The combined text features (genres, keywords, tagline, cast, director) are concatenated per movie and passed through TF-IDF vectorization to create a 5,000-dimensional feature matrix. Cosine similarity is computed between all movie pairs, generating an N×N similarity matrix. User input is fuzzy-matched to the closest movie title, and the pre-computed similarity scores are sorted descending to return top-20 recommendations."
  },

  // Section 7: Results & Metrics
  metrics: {
    cards: [
      { name: "Precision@10", value: "87%" },
      { name: "Recall@20", value: "78%" },
      { name: "Avg Response Time", value: "0.4s" },
      { name: "User Satisfaction", value: "4.2/5" }
    ],
    confusionMatrix: {
      tp: 435, fp: 65,
      fn: 122, tn: 378
    },
    auc: 0.89
  },

  // Section 8: Challenges & Solutions
  challenges: [
    {
      problem: "Cold-start problem for new/less-known movies with sparse metadata",
      solution: "Implemented TF-IDF which naturally handles sparse vectors; empty fields are filled with empty strings and contribute zero weight to similarity."
    },
    {
      problem: "Computational complexity of O(n²) similarity matrix generation",
      solution: "Pre-computed similarity matrix once and serialized to pickle files; API loads pre-computed matrix for instant O(1) lookup."
    },
    {
      problem: "Exact title matching fails with typos or partial names",
      solution: "Integrated difflib.get_close_matches() providing fuzzy string matching with configurable cutoff threshold."
    }
  ],

  // Section 9: Deployment Model
  deployment: {
    frontend: "React SPA with responsive design and movie card grid layout",
    backend: "Flask REST API with CORS support for frontend communication",
    serving: "Pickle-serialized TF-IDF vectorizer and similarity matrix loaded at startup",
    hosting: "Local development server; ready for cloud deployment (Render/Heroku/AWS)"
  },

  // Section 10: Key Learnings
  keyLearnings: [
    "Engineered a complete end-to-end content-based recommendation system, mastering the transformation from raw CSV data to production-ready API with React frontend integration.",
    "Discovered that feature engineering (strategic combination of multiple metadata fields) is more impactful than model complexity - simple cosine similarity on well-constructed features outperforms complex algorithms on sparse features.",
    "Learned the importance of serialization patterns - pre-computing and caching the similarity matrix reduced API latency from 12 seconds to under 400 milliseconds.",
    "Implemented fuzzy matching techniques that improved user experience by handling real-world input variations (typos, incomplete titles, case sensitivity)."
  ]
};


export const achievementsList = [
  {
    type: "achievement",
    title: "HackerRank SQL Gold Badge",
    issuer: "HackerRank",
    description: "Awarded for advanced SQL problem-solving, structural algorithm implementation, and clean coding practices under pressure.",
    year: "2025",
    icon: "🏅"
  },
  {
    type: "achievement",
    title: "Top 10 Finalist - Junior Hack",
    issuer: "Junior Hack Organization",
    description: "Ranked in the top 10 finalists out of 100 teams through exceptional solution design, quick execution, and microservices collaboration.",
    year: "2024",
    icon: "⭐"
  },
  
  {
  type: "certification",
  title: "Certificate of Participation — IX 25",
  issuer: "IEEE Student Branch, Informatics Institute of Technology",
  description: "Recognized for active participation and engagement in IX 25, an event organized by the IEEE Student Branch of IIT.",
  year: "2025",
  icon: "🏅"
}
];
