import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import path from "path";
import dbconfig from "./src/config/dbconfig.ts";
import indexRoutes from "./src/routes/index.ts";
// import timeout from "connect-timeout";
import swaggerDocument from "./src/documentation/swagger.ts";
import errorHandler from "./src/middlewares/errorHandler.ts";

const app = express();

// app.use(timeout("10s"));

// app.use((req, res, next) => {
//   if (!req.timedout) next();
// });

const assetsPath = path.resolve(process.cwd(), "src/assets");

mongoose.set("strictQuery", false);
mongoose
  .connect(dbconfig.MONGO_URL)
  .then(() => console.log("Berhasil terhubung ke database"))
  .catch((err) => console.error("Gagal terhubung ke database", err));

app.use("/assets", express.static(assetsPath));

app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));

app.get("/api-docs.json", (req, res) => res.json(swaggerDocument));

app.get("/api-docs", (req, res) => {
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.send(`<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>API Docs</title>
    <link rel="stylesheet" href="https://unpkg.com/swagger-ui-dist@5/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-bundle.js"></script>
    <script src="https://unpkg.com/swagger-ui-dist@5/swagger-ui-standalone-preset.js"></script>
    <script>
      window.onload = () => {
        SwaggerUIBundle({
          url: "/api-docs.json",
          dom_id: "#swagger-ui",
          presets: [SwaggerUIBundle.presets.apis, SwaggerUIBundle.SwaggerUIStandalonePreset],
        });
      };
    </script>
  </body>
</html>`);
});

app.use(indexRoutes);
app.use(errorHandler);
app.listen(dbconfig.PORT, () => console.log(`Server berjalan di port ${dbconfig.PORT}`));