import "dotenv/config"
import express, { Request, Response } from "express"

const _PORT = process.env.PORT || 3000;

const app = express()
app.use(express.json())

app.get("/", async (request: Request, response: Response) => {
  response.json({ message: "Hello World!" })
})

app.listen(_PORT, () => console.log(`Server is running on port: ${_PORT}`))
