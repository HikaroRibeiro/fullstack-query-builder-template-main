import "dotenv/config"
import express, { Request, Response } from "express"
import { knex } from "./database/knex"

const _PORT = process.env.PORT || 3000;

const app = express()
app.use(express.json())

app.post("/courses", async (request: Request, response: Response) => {

  const { name } = request.body;

  await knex('courses').insert({ name })

  return response.status(201).json({ name })
})

app.get("/courses", async (req: Request, res: Response) => {
  // const courses = await knex.raw("SELECT * FROM courses ORDER BY name");
  const courses = await knex("courses").select().orderBy("name", "asc")

  return res.status(200).json(courses)

})

app.put("/courses/:id", async (req:Request, res:Response) => {
  const { id } = req.params
  const { name } = req.body
  
  await knex("courses").update({ name }).where({ id })

  return res.json()

})

app.delete("/courses/:id", async (req:Request, res:Response) => {
  const { id } = req.params

  await knex("courses").delete().where({ id })

  return res.json()
})

app.listen(_PORT, () => console.log(`Server is running on port: ${_PORT}`))
