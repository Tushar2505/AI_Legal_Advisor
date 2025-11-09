import type { Express } from "express";
import { createServer, type Server } from "http";

// 🌍 Backend URL — set it via .env or default to localhost:8081
const SPRING_BOOT_URL = process.env.SPRING_BOOT_URL || "http://localhost:8081";

// Register all proxy routes for the app
export async function registerRoutes(app: Express): Promise<Server> {
  // -----------------------------
  // 🔹 SIGNUP (Proxy to Spring Boot)
  // -----------------------------
  app.post("/api/auth/signup", async (req, res) => {
    try {
      console.log("➡️ Forwarding signup request to:", `${SPRING_BOOT_URL}/public/signup`);

      const response = await fetch(`${SPRING_BOOT_URL}/public/signup`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        data = { message: text };
      }

      return res.status(response.status).json(data);
    } catch (error: any) {
      console.error("❌ Signup proxy error:", error.message);
      return res.status(500).json({
        status: "error",
        message:
          "Unable to connect to backend service. Please ensure Spring Boot is running on port 8081.",
      });
    }
  });

  // -----------------------------
  // 🔹 LOGIN (Proxy to Spring Boot)
  // -----------------------------
  app.post("/api/auth/login", async (req, res) => {
    try {
      console.log("➡️ Forwarding login request to:", `${SPRING_BOOT_URL}/public/login`);

      const response = await fetch(`${SPRING_BOOT_URL}/public/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(req.body),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        data = { message: text };
      }

      return res.status(response.status).json(data);
    } catch (error: any) {
      console.error("❌ Login proxy error:", error.message);
      return res.status(500).json({
        status: "error",
        message:
          "Unable to connect to backend service. Please ensure Spring Boot is running on port 8081.",
      });
    }
  });

  // -----------------------------
  // 🔹 LEGAL ADVICE (Proxy to Spring Boot → Flask)
  // -----------------------------
  app.post("/api/legal-advice", async (req, res) => {
    try {
      const { query } = req.body;
      const authHeader = req.headers.authorization;

      if (!query) {
        return res.status(400).json({ status: "error", message: "Query is required." });
      }

      if (!authHeader) {
        return res
          .status(401)
          .json({ status: "error", message: "Authorization token required." });
      }

      console.log("➡️ Forwarding legal query to:", `${SPRING_BOOT_URL}/api/legal-advice`);

      const response = await fetch(`${SPRING_BOOT_URL}/api/legal-advice`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader,
        },
        body: JSON.stringify({ query }),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        data = { message: text };
      }

      return res.status(response.status).json(data);
    } catch (error: any) {
      console.error("❌ Query proxy error:", error.message);
      return res.status(500).json({
        status: "error",
        message:
          "Unable to connect to backend service. Please ensure Spring Boot is running.",
      });
    }
  });

  // -----------------------------
  // 🔹 REPORT GENERATION (Proxy to Spring Boot → Flask)
  // -----------------------------
  app.post("/api/report", async (req, res) => {
    try {
      const { query } = req.body;
      const authHeader = req.headers.authorization;

      if (!query) {
        return res.status(400).json({ status: "error", message: "Query is required." });
      }

      console.log("➡️ Forwarding report generation request to:", `${SPRING_BOOT_URL}/api/report`);

      const response = await fetch(`${SPRING_BOOT_URL}/api/report`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: authHeader || "",
        },
        body: JSON.stringify({ query }),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        const text = await response.text();
        data = { message: text };
      }

      return res.status(response.status).json(data);
    } catch (error: any) {
      console.error("❌ PDF report proxy error:", error.message);
      return res.status(500).json({
        status: "error",
        message:
          "Unable to connect to backend service. Please ensure Flask and Spring Boot are running.",
      });
    }
  });

  // -----------------------------
  // 🔹 Health Check (for debugging)
  // -----------------------------
  app.get("/api/health", (req, res) => {
    res.json({
      status: "ok",
      message: "Express proxy is running correctly.",
      springBootBackend: SPRING_BOOT_URL,
      timestamp: new Date().toISOString(),
    });
  });

  // -----------------------------
  // ✅ Create and return HTTP server
  // -----------------------------
  const httpServer = createServer(app);
  return httpServer;
}
