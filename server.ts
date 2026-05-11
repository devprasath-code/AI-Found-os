import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import cors from "cors";
import { fileURLToPath } from "url";
import { createServer } from "http";
import { Server } from "socket.io";
import { QueueService } from "./server/services/queue";

// API Routes
import authRoutes from "./server/routes/auth";
import businessRoutes from "./server/routes/business";
import taskRoutes from "./server/routes/tasks";
import billingRoutes from "./server/routes/billing";
import analyticsRoutes from "./server/routes/analytics";
import referralRoutes from "./server/routes/referrals";
import experimentRoutes from "./server/routes/experiments";
import { setupCronJobs } from "./server/cron/worker";
import { Cluster } from "./server/services/worker-cluster/cluster";
import { AnalyticsOrchestrator } from "./server/services/analytics/orchestrator";
import { Bridge } from "./server/services/event-bus/bridge";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const httpServer = createServer(app);
  const io = new Server(httpServer, {
    cors: { origin: "*" }
  });

  const PORT = 3000;

  // Initialize Services
  QueueService.setIO(io);
  Cluster.init();
  AnalyticsOrchestrator.init();
  Bridge.init(io);
  setupCronJobs();

  app.use(cors());
  app.use(express.json());

  // WebSocket connection handling for 100K concurrent users
  io.on('connection', (socket) => {
    socket.on('join', (userId) => {
      socket.join(`user_${userId}`);
      console.log(`[Socket] User ${userId} connected`);
    });
  });

  app.use("/api/auth", authRoutes);
  app.use("/api/business", businessRoutes);
  app.use("/api/tasks", taskRoutes);
  app.use("/api/billing", billingRoutes);
  app.use("/api/analytics", analyticsRoutes);
  app.use("/api/referrals", referralRoutes);
  app.use("/api/experiments", experimentRoutes);

  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "AI Founder OS API is running" });
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  httpServer.listen(PORT, "0.0.0.0", () => {
    console.log(`🚀 AI Founder OS (High-Scale) running on http://localhost:${PORT}`);
  });
}

startServer();
