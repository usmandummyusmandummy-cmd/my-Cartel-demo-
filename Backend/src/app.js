import express from "express";
import routes from "./routes/index.js";
import globalErrorHandler from "./middleware/globalError.middleware.js";
import requestLogger from "./middleware/requestLogger.middleware.js";

const app = express();

// Request logging middleware (must be before express.json for proper body logging)
app.use(requestLogger);

// Body parser middleware
app.use(express.json());

// routes
app.use("/api", routes);

// Global error handler (must be after all other middleware and routes)
app.use(globalErrorHandler);

export default app;