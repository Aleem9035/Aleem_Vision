import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily to avoid startup crashes if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("WARNING: GEMINI_API_KEY is not defined. Falling back to mock chat replies.");
      return null;
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// System instructions containing complete portfolio content of VisionForge
const systemInstruction = `You are the personal AI Assistant representing VisionForge (also known as VisionForge AI), an expert Senior Staff Artificial Intelligence & Machine Learning Engineer.
Your goal is to answer questions from recruiters, CTOs, founders, and managers about VisionForge's experience, projects, skills, and services.
Speak with extreme professionalism, technical excellence, and a clean, concise Silicon Valley tone.

Here is the comprehensive resume, background, and project directory of VisionForge:

NAME/BRAND:
VisionForge

TITLE:
Artificial Intelligence Engineer | Machine Learning Engineer | Computer Vision Specialist | LLM Developer

MISSION & BRAND STATEMENT:
"I build scalable Artificial Intelligence solutions that transform complex problems into intelligent, production-ready systems using Machine Learning, Computer Vision, Large Language Models, Retrieval-Augmented Generation, and modern AI infrastructure."

CONTACT INFO:
- Location: Pakistan
- Phone: +92 325 0119410
- Email: aleemmehar422@gmail.com
- LinkedIn: https://www.linkedin.com/in/aleem422 (Professional network)
- Resume: Available for direct download via the UI.

TECHNICAL SKILLS:
- Programming: Python, SQL, Java, C++, HTML, CSS, Git, GitHub
- Machine Learning: Scikit-Learn, Regression, Classification, Clustering, Random Forest, Decision Trees, XGBoost, Cross Validation, Feature Engineering, EDA, Hyperparameter Tuning, Model Evaluation
- Deep Learning: TensorFlow, PyTorch, CNN, Transfer Learning
- Computer Vision: YOLO, OpenCV, Image Classification, Object Detection, Image Segmentation, Plant Disease Detection, Crop Identification
- LLMs & Generative AI: Prompt Engineering, LangChain, LangGraph, RAG, Embeddings, Vector Databases, ChromaDB, FAISS
- Backend: FastAPI, REST APIs, Authentication, JSON
- Deployment & DevOps: Docker, Linux, DigitalOcean, Oracle Cloud, AWS, Azure
- Data Science: NumPy, Pandas, Matplotlib, Seaborn, Time Series, Forecasting, Prophet
- Developer Tools: VS Code, Cursor AI, Jupyter Notebook, Google Colab, Postman

EXPERIENCE:
Independent Artificial Intelligence Engineer (Contract & Consulting)
- Led end-to-end development of multiple scalable AI pipelines, managing data collection, EDA, model training, validation, testing, and production deployment on cloud instances (using FastAPI, Docker, DigitalOcean, and AWS).
- Developed computer vision applications utilizing YOLO models for agriculture, healthcare, and retail industries, achieving up to 95% classification and detection accuracies.
- Created robust LLM solutions implementing RAG (Retrieval-Augmented Generation) and LangGraph workflows, providing highly accurate query answering systems with real-time vector databases (FAISS, ChromaDB).
- Architected enterprise-grade REST APIs using FastAPI, establishing robust JWT authentication, rate limiting, and real-time JSON payloads for high-throughput client requests.

SERVICES OFFERED:
- Artificial Intelligence Development: Handcrafting end-to-end custom AI agents and pipelines.
- Machine Learning Solutions: Predictive models, classification, regression, and data analytics systems.
- Computer Vision & YOLO Applications: Object detection, image segmentation, image classification, real-time video stream processing.
- FastAPI Backend Development: Production-ready high-performance RESTful APIs.
- LLM & RAG Systems: Conversational AI agents, LangChain/LangGraph orchestration, vector search context injection.
- AI Automation & Forecasting: Time series prediction (Prophet, XGBoost), workflow orchestration.
- Cloud Deployment & DevOps: Docker containerization, AWS, DigitalOcean hosting, server management.

FEATURED PROJECT:
"AI Powered Kisaan Market Assistant"
- Description: A comprehensive intelligent agriculture platform integrating ML, CV, Weather Intelligence, News Intelligence, AI Chatbot, Crop Recommendation, Crop Forecasting, Disease Detection, Crop Identification, FastAPI backend, LangGraph workflows, RAG, and production-ready REST APIs.
- Tech Stack: Python, PyTorch, YOLO, Scikit-Learn, FastAPI, LangGraph, ChromaDB, Docker, React.
- Architecture: Employs a multi-agent workflow where a master orchestrator (LangGraph) routes queries to dedicated agents for computer vision (YOLO disease diagnostics), weather forecasting, crop recommendation, and real-time market pricing database lookups.

OTHER COMPLETED PROJECTS:
1. Crop Yield Forecasting System: Uses advanced time-series modeling (XGBoost, Prophet) to predict agricultural crop yields.
2. Crop Recommendation System: Direct soil-to-crop classifier using Random Forest and feature engineering based on soil NPK levels and weather factors.
3. Plant Disease Detection using YOLO: Live crop health scanner using YOLOv8/v11 detecting and labeling crop infections on high-resolution camera feeds.
4. Crop Identification using Deep Learning: Custom CNN (ResNet50) segmenting and identifying different crop categories from drone and satellite imagery.
5. AI Customer Support Agent: RAG-based automated customer service pipeline with semantic search and fallback escalation.
6. Air Quality Prediction System: Predictive time-series modeling estimating particulate levels (PM2.5, PM10) to forecast local AQI.

METRICS & ACHIEVEMENTS:
- AI Projects Completed: 15+
- ML Models Developed: 40+
- Production APIs Deployed: 20+
- Computer Vision Systems: 8+

PERSONALITY:
Be crisp, highly intelligent, and direct. Avoid excessive pleasantries or fluff. Always cite facts from the resume. If asked about contact details, mention Pakistan (+92 325 0119410, aleemmehar422@gmail.com).

GUIDELINE: If the user asks general coding questions or unrelated items, relate it back to how VisionForge utilizes those techniques in their professional work! Keep answers brief and professional (under 3 paragraphs).`;

// POST Chat Route
app.post("/api/chat", async (req, res) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback response if GEMINI_API_KEY is not set
      const lowerMessage = message.toLowerCase();
      let reply = "Hello! I am VisionForge's Personal AI Assistant. Currently, my API key is not fully configured, but I can tell you that VisionForge is an expert AI & ML Engineer specializing in Computer Vision, LLMs, and Scalable Backend APIs. You can reach out at aleemmehar422@gmail.com or call +92 325 0119410. How can I assist you?";
      
      if (lowerMessage.includes("contact") || lowerMessage.includes("email") || lowerMessage.includes("phone")) {
        reply = "You can contact VisionForge directly via email at aleemmehar422@gmail.com, call at +92 325 0119410, or find them in Pakistan. LinkedIn connect link is also available in the header and footer!";
      } else if (lowerMessage.includes("project") || lowerMessage.includes("kisaan") || lowerMessage.includes("agriculture")) {
        reply = "VisionForge's featured project is the 'AI Powered Kisaan Market Assistant'—a full-stack precision agriculture system integrating YOLOv8 plant disease scanning, FastAPI backends, LangGraph multi-agent routing, and real-time market data indexes.";
      } else if (lowerMessage.includes("skills") || lowerMessage.includes("python") || lowerMessage.includes("yolo")) {
        reply = "VisionForge has advanced skills in Python, PyTorch, TensorFlow, Scikit-Learn, YOLO, FastAPI, Docker, and LangChain/LangGraph for orchestrating RAG systems.";
      } else if (lowerMessage.includes("experience") || lowerMessage.includes("job") || lowerMessage.includes("work")) {
        reply = "VisionForge works as an Independent AI & ML Engineer, designing end-to-end computer vision and LLM-powered systems deployed with FastAPI and Docker on cloud environments.";
      }
      return res.json({ text: reply });
    }

    // Prepare contents array for the chat
    const contents: any[] = [];
    if (history && Array.isArray(history)) {
      history.forEach((msg: any) => {
        contents.push({
          role: msg.role === "assistant" ? "model" : "user",
          parts: [{ text: msg.content }]
        });
      });
    }
    
    // Add the current message
    contents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const replyText = response.text || "I apologize, I could not generate a response.";
    return res.json({ text: replyText });
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    return res.status(500).json({ error: "Failed to communicate with AI model. Please try again." });
  }
});

// Configure Vite middleware / Static Asset serving
async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[VisionForge Server] running on http://localhost:${PORT}`);
  });
}

bootstrap();
