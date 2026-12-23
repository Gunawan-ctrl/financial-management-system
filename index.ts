import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import dbconfig from "./src/config/dbconfig.ts";
import indexRoutes from "./src/routes/index.ts";
import swaggerDocument from "./src/documentation/swagger.ts";
import errorHandler from "./src/middlewares/errorHandler.ts";

const app = express();

const assetsPath = path.resolve(process.cwd(), "src/assets");

mongoose.set("strictQuery", false);
mongoose
  .connect(dbconfig.MONGO_URL)
  .then(() => console.log("Berhasil terhubung ke database"))
  .catch((err) => console.error("Gagal terhubung ke database", err));

app.use("/assets", express.static(assetsPath));

app.use(
  cors({
    origin: process.env.ALLOW_ORIGIN,
  }),
);
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

app.get("/api-docs.json", (req, res) => res.json(swaggerDocument));

app.get("/api-docs", (req, res) => {
  res.sendFile(path.resolve(process.cwd(), "src/documentation/swagger.html"));
});

app.use(indexRoutes);
app.use(errorHandler);
app.listen(dbconfig.PORT, () => console.log(`Server berjalan di port ${dbconfig.PORT}`));