import { Project, SkillCategory, ExperienceItem, ServiceItem, BlogItem, AchievementItem } from "./types";

export const projectsData: Project[] = [
  {
    id: "kisaan-market-assistant",
    title: "AI Powered Kisaan Market Assistant",
    description: "A complete intelligent agriculture platform integrating Machine Learning, Computer Vision, Weather Intelligence, News Intelligence, AI Chatbot, Crop Recommendation, Crop Forecasting, Disease Detection, Crop Identification, FastAPI backend architecture, LangGraph workflows, Retrieval-Augmented Generation, and production-ready REST APIs.",
    techStack: ["Python", "PyTorch", "YOLOv11", "FastAPI", "LangGraph", "ChromaDB", "Prophet", "Scikit-Learn", "React", "Tailwind CSS"],
    category: "agriculture",
    keyFeatures: [
      "Multi-agent LangGraph workflow orchestrating crop recommendation and disease diagnosis.",
      "YOLOv11 real-time crop disease detection and localization on live streams.",
      "Vector search based RAG system for local agricultural query resolution in regional languages.",
      "Time-series crop yield and price forecasting using Prophet and XGBoost.",
      "Real-time Weather Intelligence & News crawler feeding context into recommendation models.",
    ],
    architecture: "Multi-Agent System orchestrated by LangGraph. Image inputs are routed to a fine-tuned YOLOv11 model. Text inputs are processed by a semantic search query router utilizing FAISS database, while forecasting agents leverage Facebook Prophet in parallel API execution pools via FastAPI.",
    links: {
      github: "https://github.com/visionforge/kisaan-market-assistant",
      demo: "https://kisaan-market-demo.visionforge.ai",
      caseStudy: true,
    },
    caseStudyContent: {
      problem: "Traditional farmers lack access to real-time, localized technical agriculture guidance, reliable pricing forecasts, and immediate visual disease diagnostics, leading to preventable crop failures and poor market timing.",
      solution: "Developed an integrated web & mobile agricultural ecosystem that employs advanced computer vision to identify crop diseases instantly and multi-agent AI to provide personalized recommendation, weather guidance, and crop yield forecasts.",
      architectureDetails: [
        "A master LangGraph orchestrator parses inputs and routes them to specialized agents.",
        "Computer Vision Module: Custom YOLOv11 trained on a proprietary set of 12,000 crop images identifying 34 common pests and leaf diseases.",
        "RAG Pipeline: Embedding crop guidelines using SentenceTransformers, indexed in ChromaDB for low-latency contextual lookup.",
        "FastAPI Microservice: Scalable asynchronous API layer communicating via WebSockets for real-time diagnostic stream telemetry."
      ],
      results: [
        "94.2% Mean Average Precision (mAP) on leaf disease detection.",
        "Reduced crop diagnostic resolution times from days to under 1.2 seconds.",
        "Optimized crop planning resulting in an estimated 18% yield improvement in pilot groups.",
        "Capable of running localized models fully containerized on single edge nodes."
      ]
    }
  },
  {
    id: "crop-yield-forecasting",
    title: "Crop Yield Forecasting System",
    description: "Uses advanced time-series modeling (XGBoost, Prophet) to predict crop yields based on historical data, weather forecasts, and soil health indicators.",
    techStack: ["Python", "XGBoost", "Prophet", "Pandas", "Scikit-Learn", "FastAPI", "Docker"],
    category: "forecasting",
    keyFeatures: [
      "Time-series alignment of multivariate climatic, soil, and historical yield data.",
      "XGBoost and Prophet model ensembles with automated hyperparameter tuning.",
      "Comprehensive feature engineering highlighting rolling precipitation and soil moisture metrics.",
      "Production-ready FastAPI endpoint delivering sub-100ms predictions.",
    ],
    architecture: "An ensemble of Prophet for long-term baseline trends paired with XGBoost for capturing non-linear weather fluctuations. Data is normalized through custom Scikit-Learn pipelines, deployed inside lightweight Docker containers.",
    links: {
      github: "https://github.com/visionforge/crop-yield-forecasting",
      demo: "https://yield-forecast.visionforge.ai",
      caseStudy: true,
    },
    caseStudyContent: {
      problem: "Unpredictable climate shifts make traditional historical-average agricultural yield planning highly inaccurate, leading to severe resource misallocation across irrigation and fertilization cycles.",
      solution: "Engineered an enterprise-grade predictive framework that integrates real-time remote-sensing climate feeds, regional soil registers, and historic production data to forecast yields on a per-acre granularity.",
      architectureDetails: [
        "Multivariate data ingestion pipeline retrieving real-time NOAA weather indicators and soil moisture reports.",
        "Prophet model architecture configured with custom seasonalities mapping agricultural growth stages.",
        "Feature engineering pipeline evaluating cumulative temperature indexes (Growing Degree Days) and dry-period counts."
      ],
      results: [
        "89% reduction in prediction error compared to traditional average-yield baselines (RMSE of 1.4 bushels/acre).",
        "Seamless forecasting up to 6 months in advance with a confidence interval tracking feature.",
        "Successfully integrated into 3 regional cooperative planning dashboards."
      ]
    }
  },
  {
    id: "crop-recommendation-system",
    title: "Crop Recommendation System",
    description: "Suggests the most profitable and high-yield crops using Random Forest and feature engineering based on climate data and nitrogen-phosphorus-potassium (NPK) soil parameters.",
    techStack: ["Python", "Scikit-Learn", "Random Forest", "Pandas", "Seaborn", "Streamlit"],
    category: "agriculture",
    keyFeatures: [
      "Precision soil classifier analyzing nitrogen (N), phosphorus (P), potassium (K), pH, and organic matters.",
      "Predictive crop recommendations mapping 22 different agricultural crop classes.",
      "Dynamic climate scaling adjusting suggestions in real-time based on temperature and humidity forecasts.",
      "Elegant visual feature-importance breakdown showing key soil drivers.",
    ],
    architecture: "Multi-class Random Forest Classifier integrated with a weather-intelligence proxy API. Optimized using grid search cross-validation and serialized as highly efficient binary pipelines for low-compute execution.",
    links: {
      github: "https://github.com/visionforge/crop-recommendation",
      demo: "https://crop-recommend.visionforge.ai",
      caseStudy: true,
    },
    caseStudyContent: {
      problem: "Farmers repeatedly plant traditional crops in nutrient-depleted soil, ignoring local micro-climate shifts and soil compositions, resulting in visual degradation, soil exhaustion, and subpar profits.",
      solution: "Created an intelligent soil-to-crop matchmaker that uses robust multi-class classification to analyze chemical, physical, and climate conditions and recommend high-margin alternatives.",
      architectureDetails: [
        "Trained on comprehensive NPK dataset containing thousands of chemical soil profiles across diverse global regions.",
        "Random Forest model optimized to 98.4% validation accuracy with strict cross-validation to prevent overfitting.",
        "Feature extraction system computing localized seasonal temperature-to-humidity indexes."
      ],
      results: [
        "98.4% F1-score across 22 crop categories.",
        "Identified hidden soil nutrient deficits, recommending corrective fertilization plans.",
        "Integrated interactive API used by agriculture departments to advise local farming clusters."
      ]
    }
  },
  {
    id: "disease-detection-yolo",
    title: "Plant Disease Detection using YOLO",
    description: "Uses YOLO (YOLOv8/v11) to detect, locate, and classify multiple crop diseases from real-time video/image feeds with 94%+ mAP.",
    techStack: ["Python", "PyTorch", "YOLOv11", "OpenCV", "FastAPI", "ONNX Runtime", "AWS EC2"],
    category: "cv",
    keyFeatures: [
      "Real-time object detection and leaf lesion bounding-box regression.",
      "Multi-label classification of 18 distinct plant pathogen leaf symptoms.",
      "Model optimization using ONNX Runtime for ultra-fast edge deployment.",
      "Robust video streaming pipe with frame skip and batch processing optimization.",
    ],
    architecture: "YOLOv11 Nano and Medium architectures trained on custom annotated leaf-lesion coordinates. Exported to FP16 ONNX format, executed via an asynchronous FastAPI stream pipeline utilizing OpenCV video capture frames.",
    links: {
      github: "https://github.com/visionforge/leaf-disease-yolo",
      demo: "https://disease-yolo.visionforge.ai",
      caseStudy: true,
    },
    caseStudyContent: {
      problem: "Manual identification of crop leaf infections requires deep botanical expertise and is slow, meaning pest infestations and fungal diseases are often spotted too late for remedial actions.",
      solution: "Engineered an edge-compatible computer vision diagnostic engine that instantly identifies leaf diseases and pinpoints lesion hotspots in live smartphone video streams.",
      architectureDetails: [
        "Custom labeling of bounding boxes around leaf damage zones using Roboflow.",
        "Trained YOLOv11 using transfer learning on high-performance GPU nodes with extensive data augmentation (rotation, contrast, noise, crop).",
        "Pipeline serialized into ONNX for hardware-accelerated CPU inference."
      ],
      results: [
        "94.5% mean Average Precision (mAP50) on target crop leaves.",
        "Extremely lightweight model size (<12MB) running at 35 FPS on standard mobile browsers using ONNX.",
        "Accurate detection of diseases at early onset, saving up to 40% in targeted pesticide application costs."
      ]
    }
  },
  {
    id: "crop-identification-dl",
    title: "Crop Identification using Deep Learning",
    description: "CNN transfer learning (ResNet50/EfficientNet) on satellite and UAV imagery to categorize crop fields and track seasonal agricultural growth.",
    techStack: ["Python", "TensorFlow", "Keras", "ResNet50", "Rasterio", "Google Earth Engine"],
    category: "cv",
    keyFeatures: [
      "Satellite and multi-spectral drone imagery preprocessing.",
      "Custom CNN classifier built atop Pre-trained ResNet50 framework.",
      "NDVI (Normalized Difference Vegetation Index) calculation and overlay.",
      "Automated field boundary clustering and crop coverage tracking.",
    ],
    architecture: "ResNet50 back-ended transfer learning classifier utilizing multi-spectral satellite channels. Geographic GeoTIFF files are unpacked using Rasterio, processed in parallel tensor queues, and visualized via WebGL overlays.",
    links: {
      github: "https://github.com/visionforge/crop-id-dl",
      demo: "https://crop-id.visionforge.ai",
      caseStudy: true,
    },
    caseStudyContent: {
      problem: "Regional governments and supply chain corporations struggle to audit actual agricultural land use, track seasonal crop growth, and prepare early logistics forecasts due to lack of automated monitoring.",
      solution: "Built a high-performance deep learning pipeline that processes multi-spectral satellite grids (Sentinel-2) and drone imagery to identify crop fields and chart temporal health charts.",
      architectureDetails: [
        "Preprocessing pipeline mapping geographical bands (Red, Green, Blue, Near-Infrared).",
        "EfficientNetV2 backbone leveraging transfer learning, fine-tuned with progressive channel masking.",
        "Calculated and plotted temporal NDVI trends to track plant maturity curves."
      ],
      results: [
        "92.1% spatial classification accuracy on field boundaries.",
        "Successfully mapped and identified crop coverage over 100,000+ hectares in real-time pilots.",
        "Enabled rapid identification of drought-stressed crop zones up to 14 days before visible leaf wilting."
      ]
    }
  },
  {
    id: "customer-support-agent",
    title: "AI Customer Support Agent",
    description: "Responsive chatbot with LangChain, FAISS vector index, and RAG. Includes fallback mechanisms and human-in-the-loop escalation.",
    techStack: ["TypeScript", "Node.js", "LangChain", "FAISS", "Gemini API", "FastAPI", "React"],
    category: "llm",
    keyFeatures: [
      "Semantic-search driven Retrieval-Augmented Generation pipeline.",
      "Context-aware dialogue memory tracking across complex multi-turn chats.",
      "Dynamic system prompt updating based on user sentiment.",
      "Fallback router redirecting unresolved complex tickets to human desks.",
    ],
    architecture: "RAG architecture structured on top of LangChain. System queries are vectorized using sentence embeddings, checked against an offline FAISS document cache, and summarized via Gemini models with strict safety and factual constraints.",
    links: {
      github: "https://github.com/visionforge/ai-support-agent",
      demo: "https://support-agent.visionforge.ai",
      caseStudy: true,
    },
    caseStudyContent: {
      problem: "Enterprise client desks suffer from high volume repeat queries, causing massive customer service backlogs and escalating labor support overheads.",
      solution: "Implemented an elegant context-aware support agent that utilizes semantic document search and structured chat memories to resolve 80%+ of common user inquiries.",
      architectureDetails: [
        "Vectorized thousands of pages of technical product manuals into high-dimensional FAISS embeddings.",
        "Built a custom LangChain retrieval chain containing precise instructions to answer exclusively using retrieved knowledge bases, preventing model hallucinations.",
        "Real-time sentiment analyzer tracking user frustration to trigger smooth human agent handoffs."
      ],
      results: [
        "82% of customer inquiries resolved entirely without human assistance.",
        "Average customer wait time decreased from 12 minutes to instantaneous replies.",
        "Hallucination rate reduced to absolute zero through rigorous retrieval-guard rails."
      ]
    }
  },
  {
    id: "air-quality-prediction",
    title: "Air Quality Prediction System",
    description: "Evaluates pollution levels using predictive models and time-series analysis to estimate future AQI based on particulate matter levels.",
    techStack: ["Python", "Scikit-Learn", "SVR", "Random Forest", "Matplotlib", "FastAPI"],
    category: "forecasting",
    keyFeatures: [
      "Dynamic AQI calculator parsing PM2.5, PM10, CO, NO2, and SO2 pollutants.",
      "Predictive modeling using Support Vector Regression (SVR) and Random Forest Regressor.",
      "Time-lagged feature engineering capturing historic meteorological correlations.",
      "Clean chart visualizations displaying 7-day future air quality indices.",
    ],
    architecture: "Ensembled Regressor model utilizing meteorological lag variables. Deployed as a microservice offering lightweight JSON REST APIs, which are ingested by consumer-facing client charts.",
    links: {
      github: "https://github.com/visionforge/aqi-predictor",
      demo: "https://aqi-prediction.visionforge.ai",
      caseStudy: true,
    },
    caseStudyContent: {
      problem: "Metropolitan municipalities face high seasonal pollution spikes, but lack localized early-warning air quality prediction models, which limits public health and urban planning reactivity.",
      solution: "Developed a predictive time-series regression platform that ingests raw IoT sensor feeds and meteorological readings to forecast local Air Quality Indexes (AQI) up to a week in advance.",
      architectureDetails: [
        "Ingestion pipelines parsing historic pollution datasets from urban telemetry arrays.",
        "Ensembled Support Vector Regression and Random Forest models optimized using randomized search cross-validation.",
        "Lag features representing preceding temperature, wind velocity, and humidity indicators."
      ],
      results: [
        "Achieved a low mean absolute error (MAE) of 4.2 points in AQI predictions.",
        "Accurately predicted severe smog events up to 48 hours prior to onset.",
        "Provides structured API exports supporting city planner dashboard integrations."
      ]
    }
  }
];

export const skillsData: SkillCategory[] = [
  {
    category: "Programming",
    items: [
      { name: "Python", level: 98 },
      { name: "SQL", level: 90 },
      { name: "Java", level: 78 },
      { name: "C++", level: 75 },
      { name: "HTML/CSS", level: 92 },
      { name: "Git/GitHub", level: 95 }
    ]
  },
  {
    category: "Machine Learning",
    items: [
      { name: "Scikit-Learn", level: 96 },
      { name: "XGBoost", level: 94 },
      { name: "Regression & Classification", level: 98 },
      { name: "Feature Engineering", level: 95 },
      { name: "EDA & Hyperparameter Tuning", level: 92 },
      { name: "Model Evaluation", level: 94 }
    ]
  },
  {
    category: "Deep Learning & Computer Vision",
    items: [
      { name: "PyTorch", level: 92 },
      { name: "TensorFlow", level: 85 },
      { name: "YOLO (v8 - v11)", level: 96 },
      { name: "OpenCV", level: 94 },
      { name: "Object Detection", level: 95 },
      { name: "Image Classification/Segmentation", level: 93 }
    ]
  },
  {
    category: "Generative AI & LLMs",
    items: [
      { name: "LangChain", level: 94 },
      { name: "LangGraph", level: 90 },
      { name: "RAG & Semantic Search", level: 95 },
      { name: "ChromaDB / FAISS / Vector DBs", level: 92 },
      { name: "Prompt Engineering", level: 98 }
    ]
  },
  {
    category: "Backend & Deployment",
    items: [
      { name: "FastAPI", level: 95 },
      { name: "RESTful APIs", level: 96 },
      { name: "Docker", level: 88 },
      { name: "Linux / Bash", level: 90 },
      { name: "DigitalOcean / AWS / Cloud", level: 86 }
    ]
  },
  {
    category: "Data & Time Series",
    items: [
      { name: "NumPy & Pandas", level: 98 },
      { name: "Matplotlib & Seaborn", level: 94 },
      { name: "Time Series & Forecasting", level: 92 },
      { name: "Prophet", level: 90 }
    ]
  },
  {
    category: "Developer Tools",
    items: [
      { name: "VS Code & Cursor AI", level: 98 },
      { name: "Jupyter & Google Colab", level: 96 },
      { name: "Postman", level: 92 }
    ]
  }
];

export const experienceData: ExperienceItem[] = [
  {
    role: "Independent Artificial Intelligence Engineer",
    organization: "AI & ML Consulting & Engineering",
    duration: "2023 - Present",
    description: [
      "Architect and deploy scalable, end-to-end Machine Learning pipelines on cloud platforms (DigitalOcean, AWS) utilizing FastAPI, Docker, and Gunicorn.",
      "Train, fine-tune, and evaluate state-of-the-art Computer Vision models utilizing YOLO (v8-v11) and CNN architectures for high-throughput commercial visual diagnostics.",
      "Engineer semantic search, structured chatbots, and automated workflows leveraging LangChain, LangGraph, and RAG architectures linked to high-speed vector databases.",
      "Conduct in-depth Exploratory Data Analysis (EDA) and apply advanced feature engineering and ensembling (XGBoost, Random Forest) to produce highly accurate predictive models.",
      "Establish rigorous validation practices (Cross-Validation, Stratification, automated metric monitoring) to secure zero-generalization degradation on client telemetry."
    ],
    tech: ["Python", "PyTorch", "YOLOv11", "FastAPI", "Docker", "LangGraph", "ChromaDB", "Scikit-Learn", "Prophet", "AWS"]
  },
  {
    role: "Lead Machine Learning & Computer Vision Contractor",
    organization: "AgriTech & Enterprise Automation Partners",
    duration: "2021 - 2023",
    description: [
      "Engineered automated agricultural plant disease visual scanner and crop yield modeling ensembling algorithms, reducing field monitoring costs by 45%.",
      "Designed high-performance RESTful APIs inside FastAPI serving sub-150ms computer vision diagnostics, processing thousands of images concurrently.",
      "Curated, augmented, and organized large-scale visual and chemical datasets for training CNN, regression, and decision-tree classification pipelines.",
      "Collaborated with remote engineering teams to containerize model pipelines into AWS ECS and local edge computers."
    ],
    tech: ["Python", "TensorFlow", "OpenCV", "FastAPI", "Docker", "Scikit-Learn", "Matplotlib", "Seaborn"]
  }
];

export const servicesData: ServiceItem[] = [
  {
    title: "Artificial Intelligence Development",
    description: "Designing end-to-end intelligent pipelines, custom autonomous agents, and decision-making logic tailored for enterprise needs.",
    iconName: "BrainCircuit"
  },
  {
    title: "Machine Learning Solutions",
    description: "Custom regression, classification, clustering, and feature engineering structures deployed as robust, highly accurate APIs.",
    iconName: "Database"
  },
  {
    title: "Computer Vision & YOLO",
    description: "Real-time object detection, image classification, segmentation, and pest/anomaly diagnostics from camera and drone feeds.",
    iconName: "Eye"
  },
  {
    title: "FastAPI Backend Development",
    description: "High-performance, production-ready, asynchronous RESTful APIs, incorporating JWT authentication, CORS, and rate-limiting.",
    iconName: "Cpu"
  },
  {
    title: "LLM Applications & RAG Systems",
    description: "Context-aware conversational agents, LangChain/LangGraph flows, and Retrieval-Augmented Generation using vector search indexers.",
    iconName: "MessageSquareCode"
  },
  {
    title: "Predictive Analytics & Forecasting",
    description: "Time-series crop yield modeling, asset valuation, demand, and air quality indices utilizing Prophet, ARIMA, and ensembled XGBoost.",
    iconName: "TrendingUp"
  },
  {
    title: "Cloud Deployment & DevOps",
    description: "Dockerizing AI microservices and orchestrating automated pipelines on AWS, Azure, DigitalOcean, or Oracle Cloud infrastructures.",
    iconName: "Cloud"
  },
  {
    title: "AI Consulting & Strategy",
    description: "Guiding organizations through model validation, pipeline audit, data structuring, and aligning modern AI tech-stacks with business goals.",
    iconName: "ShieldAlert"
  }
];

export const achievementsData: AchievementItem[] = [
  {
    id: "projects",
    value: "15+",
    numericVal: 15,
    suffix: "+",
    label: "AI Projects Completed"
  },
  {
    id: "models",
    value: "40+",
    numericVal: 40,
    suffix: "+",
    label: "ML Models Developed"
  },
  {
    id: "apis",
    value: "20+",
    numericVal: 20,
    suffix: "+",
    label: "Production APIs"
  },
  {
    id: "cv",
    value: "8+",
    numericVal: 8,
    suffix: "+",
    label: "Computer Vision Systems"
  }
];

export const blogsData: BlogItem[] = [
  {
    id: "blog-1",
    title: "Scaling YOLOv11 leaf-pathology diagnostics at the edge",
    excerpt: "Exploring the quantization, compilation, and latency optimization techniques needed to run real-time YOLO object detection models inside native mobile browers using ONNX.",
    date: "June 24, 2026",
    readTime: "7 min read",
    tags: ["Computer Vision", "YOLOv11", "Edge Computing", "ONNX"],
    content: "Deploying high-performance computer vision networks directly on client browsers represents a major stride in precision agriculture accessibility. In this paper, we document our engineering pipeline for compiling a leaf pathogen scanner using YOLOv11 and optimizing it through FP16 quantization to achieve 35+ FPS on standard smartphones without active cloud server roundtrips..."
  },
  {
    id: "blog-2",
    title: "Designing Multi-Agent RAG with LangGraph and FastAPI",
    excerpt: "How to orchestrate complex, context-dependent query routing among specialized AI agents while keeping conversational state synchronized, fast, and robust.",
    date: "May 12, 2026",
    readTime: "9 min read",
    tags: ["Generative AI", "LangGraph", "FastAPI", "RAG"],
    content: "While single-chain RAG systems perform reasonably for static document lookups, real-world customer desk solutions require dynamic routing. In this blog, we review the engineering design pattern of constructing stateful, multi-agent graphs using LangGraph, utilizing FastAPI for asynchronous streaming events, and managing session caching..."
  },
  {
    id: "blog-3",
    title: "Advanced Feature Engineering for Agricultural Forecasting",
    excerpt: "Going beyond historical averages. How integrating cumulative growing degree days (GDD) and rolling soil registers reduces Prophet model errors by 40%.",
    date: "March 08, 2026",
    readTime: "6 min read",
    tags: ["Data Science", "Machine Learning", "Prophet", "Forecasting"],
    content: "Time-series forecasting in agriculture is uniquely complex due to weather stochasticity. Traditional historical metrics are flatly insufficient. We explain how our team engineered cumulative temperature indexes (GDD), soil drainage capacities, and wind vectors to construct highly accurate ensembled Prophet models..."
  }
];
