import express from "express";
import cors from "cors";
import profileRoutes from "./routes/companyProfileRoutes";
import path from "path";
import authRoutes from './routes/authRoutes';
import headquarterRoutes from "./routes/headquarterProfileRoutes";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

app.use("/api/profiles", profileRoutes);
app.use("/api/company", profileRoutes);
app.use("/uploads", express.static(path.join(__dirname, "..", "uploads")));
app.use("/api/auth", authRoutes); 
app.use("/api/headquarters", headquarterRoutes);


app.get("/", (req, res) => {
  res.send("JobPortal server is running ");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
