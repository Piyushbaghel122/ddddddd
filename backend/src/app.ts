import "dotenv/config";
import express, {
  type ErrorRequestHandler,
  type Request,
  type Response,
} from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import authRouter from "./routes/authRouter.js";
import courseRouter from "./routes/courseRoutes.js";
import profileRouter from "./routes/profileRouttes.js";

const app = express();

app.use(express.json());
app.use(cookieParser());
app.use(morgan("dev"));
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use("/api/auth", authRouter);
app.use("/api/courses", courseRouter);
app.use("/api/profile", profileRouter);

app.get("/", (_req: Request, res: Response) => {
  res.send("hello-server");
});

const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
  const status =
    typeof error?.status === "number" && error.status >= 400
      ? error.status
      : 500;

  return res.status(status).json({
    message:
      status === 500
        ? "Internal server error"
        : error.message || "Request failed",
  });
};

app.use(errorHandler);

export default app;
