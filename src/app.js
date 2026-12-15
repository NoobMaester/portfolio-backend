import express from "express";
import cors from "cors";
import blogRouter from "./routers/blogRouter.js";
import authRouter from "./routers/authRouter.js"

import healthRouter from "./routers/healthRouter.js";
import notFound from "./middleware/notFound.js";
import errorHandler from "./middleware/errorHandler.js";

const app = express();
const origins = (process.env.FRONTEND_URL || "").split(",");
app.use(cors({origin:origins}));

//built-in middleware to parse request bodies
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/blogs", blogRouter);
app.use("/api/auth", authRouter);

app.get("/", (req, res) => {
res.status(200).json({ message: "Portfolio API is running" });
});

app.use("/api/health", healthRouter);
app.use(notFound);
app.use(errorHandler);

export default app;