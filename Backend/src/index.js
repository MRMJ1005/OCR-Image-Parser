import express from "express"
import cors from "cors"
import parseRoutes from "./routes/parse.routes.js"

const app = express()

app.use(cors({
    origin: "http://localhost:5001",
    credentials:true,
}));

app.use(express.json())

app.use("/parse",parseRoutes)

// // Routes
// app.use("/", llmroutes)

app.listen(5001, () => {
    console.log("Server is running on http://localhost:5001")
})