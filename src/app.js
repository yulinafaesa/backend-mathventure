const express = require("express");
const cors = require("cors");
const { initDb, dbConfig } = require("./config/database");
const apiRoutes = require("./routes/api");
const { errorHandler, notFoundHandler } = require("./middlewares/errorHandler");
const app = express();
app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use((req, _res, next) => {
 if (req.url.startsWith("/api/api/")) req.url = req.url.replace(/^[/]api[/]api[/]/, "/api/");
 else if (req.url === "/api/api") req.url = "/api"; next();
});
app.get("/", (_req,res) => res.json({status:"success",message:"Backend Aplikasi MathVenture Berjalan"}));
app.use("/api", async (req,res,next) => {
 if (req.path === "/health" || req.path.startsWith("/ai")) return next();
 try { await initDb(); return next(); }
 catch(err) { console.error("MySQL initialization error:",err.message); return res.status(503).json({ok:false,message:`Gagal terhubung / inisialisasi MySQL (${dbConfig.host}:${dbConfig.port}/${dbConfig.database}). ${err.message}`}); }
});
app.use("/api",apiRoutes);
app.use("/api",notFoundHandler);
app.use(errorHandler);
module.exports=app;
