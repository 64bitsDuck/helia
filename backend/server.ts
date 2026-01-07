/**
 * BACKEND ENTRY POINT
 * This file implements the REST API architecture.
 * It is ready to be run with `ts-node server.ts` or similar.
 */

import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes';
import subscriptionRoutes from './routes/subscriptionRoutes';

// Fix for missing @types/node in the environment
declare const require: any;
declare const module: any;

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes Registration
app.use('/api/users', userRoutes);
app.use('/api/subscriptions', subscriptionRoutes);

// Root Endpoint
app.get('/', (req, res) => {
  res.json({ 
    message: "Hélia API is running",
    documentation: "/docs",
    version: "1.0.0"
  });
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok', 
    database: 'simulated (no real connection)',
    timestamp: new Date()
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({ message: "Endpoint not found" });
});

// Start Server (Only if not imported as module)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`
      🚀 Hélia API Server running on port ${PORT}
      - Users: http://localhost:${PORT}/api/users
      - Plans: http://localhost:${PORT}/api/subscriptions/plans
    `);
  });
}

export default app;