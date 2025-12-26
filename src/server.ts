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

app.post("/modules", async (req: Request, res: Response) => {
  const { name, id_course } = req.body;

  try {
    await knex("course_modules").insert({ name, id_course })
  }catch(error){
    return res.status(400).send("Código do curso inexistente.")
    // throw new Error("Error nas informações fornecidas.")
  }

  return res.status(201).json({message: `Registro criado: ${name}`})
})

app.get("/modules", async (req:Request, res:Response) => {
  const modules = await knex("course_modules").select()

  return res.status(200).json(modules)
})

app.get("/course/:id/modules", async (req:Request, res:Response)=>{
  const {id} = req.params;

  const courses_modules = await knex("courses")
  .select(
    "course_modules.id AS module_id",
    "courses.id AS course_id", 
    "course_modules.name AS module", 
    "courses.name AS course")
  .join("course_modules", "courses.id", "course_modules.id_course")
  .orderBy("course_id")
  
  return res.status(201).send({courses_modules})
})

app.listen(_PORT, () => console.log(`Server is running on port: ${_PORT}`))
