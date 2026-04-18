require("dotenv").config()

const express = require("express")
const cors = require("cors")
const cron = require("node-cron")

const authRoutes = require("./routes/authRoutes")
const alertRoutes = require("./routes/alertRoutes")
const investigationRoutes = require("./routes/investigationRoutes")
const statsRoutes = require("./routes/statsRoutes")

const errorHandler = require("./middleware/errorHandler")

const scanLogs = require("./jobs/logScannerJob")

const app = express()

/* ===============================
   MIDDLEWARE
================================ */

app.use(cors())
app.use(express.json())

/* ===============================
   API ROUTES
================================ */

app.use("/api/auth", authRoutes)
app.use("/api/alerts", alertRoutes)
app.use("/api/investigation", investigationRoutes)
app.use("/api/stats", statsRoutes)

/* ===============================
   ROOT ROUTE
================================ */

app.get("/", (req, res) => {
  res.send("🚀 DataShield Backend Running")
})

/* ===============================
   CRON JOB — LOG SCANNER
   Runs every 30 seconds
================================ */

cron.schedule("*/30 * * * * *", async () => {

  try {

    console.log("🔎 Running log scan...")

    await scanLogs()

  } catch (error) {

    console.error("❌ Log scan failed:", error.message)

  }

})

/* ===============================
   ERROR HANDLER
================================ */

app.use(errorHandler)

/* ===============================
   START SERVER
================================ */

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {

  console.log("===================================")
  console.log("🚀 DataShield Backend Started")
  console.log(`🌐 Server running at:`)
  console.log(`👉 http://localhost:${PORT}`)
  console.log("===================================")

})