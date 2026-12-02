require("dotenv").config();
const app=require("./app");
const {initDb,dbConfig}=require("./config/database");
const PORT=Number(process.env.PORT)||4000;
async function startServer(){try{await initDb();console.log(`Terhubung ke MySQL (${dbConfig.host}:${dbConfig.port}/${dbConfig.database})`);}catch(err){console.warn(`Peringatan: MySQL belum siap (${err.message}). Server tetap berjalan; periksa /api/health.`);}return app.listen(PORT,"0.0.0.0",()=>console.log(`Server berjalan di port ${PORT} (http://localhost:${PORT})`));}
if(require.main===module)startServer();
module.exports={app,startServer};
