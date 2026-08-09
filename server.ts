import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { parseCVText } from "./src/utils/cvParser";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Health check
  app.get("/api/health", (_req, res) => {
    res.json({ status: "ok", service: "Mohammad Firoz Alam Portfolio API" });
  });

  // AI-Powered CV Extraction Endpoint
  app.post("/api/parse-cv", async (req, res) => {
    try {
      const { cvText } = req.body;
      if (!cvText || typeof cvText !== "string") {
        return res.status(400).json({ error: "cvText string is required" });
      }

      // Check if GEMINI_API_KEY is available for AI extraction
      if (process.env.GEMINI_API_KEY) {
        try {
          const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY,
            httpOptions: {
              headers: {
                "User-Agent": "aistudio-build",
              },
            },
          });

          const response = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: `You are an expert resume/CV parser. Extract and structure the candidate's portfolio data from this CV text. Return valid JSON adhering to the provided schema.

CV TEXT:
${cvText}`,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  title: { type: Type.STRING },
                  location: { type: Type.STRING },
                  phone: { type: Type.STRING },
                  email: { type: Type.STRING },
                  linkedin: { type: Type.STRING },
                  github: { type: Type.STRING },
                  leetcode: { type: Type.STRING },
                  leetcodeCount: { type: Type.STRING },
                  profileSummary: { type: Type.STRING },
                  coreTechnologies: {
                    type: Type.OBJECT,
                    properties: {
                      Languages: { type: Type.ARRAY, items: { type: Type.STRING } },
                      Backend: { type: Type.ARRAY, items: { type: Type.STRING } },
                      Frontend: { type: Type.ARRAY, items: { type: Type.STRING } },
                      DataAndTools: { type: Type.ARRAY, items: { type: Type.STRING } },
                      WorkStyle: { type: Type.ARRAY, items: { type: Type.STRING } },
                    },
                    required: ["Languages", "Backend", "Frontend", "DataAndTools"],
                  },
                  experience: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        role: { type: Type.STRING },
                        company: { type: Type.STRING },
                        location: { type: Type.STRING },
                        duration: { type: Type.STRING },
                        highlights: { type: Type.ARRAY, items: { type: Type.STRING } },
                      },
                      required: ["role", "company", "duration", "highlights"],
                    },
                  },
                  education: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        degree: { type: Type.STRING },
                        institution: { type: Type.STRING },
                        duration: { type: Type.STRING },
                        details: { type: Type.STRING },
                      },
                      required: ["degree", "institution", "duration"],
                    },
                  },
                  projects: {
                    type: Type.ARRAY,
                    items: {
                      type: Type.OBJECT,
                      properties: {
                        id: { type: Type.STRING },
                        title: { type: Type.STRING },
                        subtitle: { type: Type.STRING },
                        technologies: { type: Type.ARRAY, items: { type: Type.STRING } },
                        category: { type: Type.STRING },
                        liveDemoUrl: { type: Type.STRING },
                        githubUrl: { type: Type.STRING },
                        descriptionBullets: { type: Type.ARRAY, items: { type: Type.STRING } },
                        interactiveDemoType: { type: Type.STRING },
                        featured: { type: Type.BOOLEAN },
                      },
                      required: ["title", "technologies", "descriptionBullets"],
                    },
                  },
                  problemSolvingHighlights: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                },
                required: ["name", "title", "projects", "experience", "coreTechnologies"],
              },
            },
          });

          if (response.text) {
            const parsedData = JSON.parse(response.text);
            return res.json({ success: true, method: "gemini-ai", data: parsedData });
          }
        } catch (aiErr) {
          console.warn("Gemini AI extraction fallback to regex parser:", aiErr);
        }
      }

      // Regex/Rule-based Fallback Parser
      const fallbackData = parseCVText(cvText);
      return res.json({ success: true, method: "regex-parser", data: fallbackData });
    } catch (err: any) {
      console.error("Parse CV Error:", err);
      res.status(500).json({ error: err.message || "Failed to parse CV text" });
    }
  });

  // Vite development vs production setup
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Portfolio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
