import express, { Request, Response } from "express";
import pool from "./DB/conection";

const app = express();
const PORT = 3000;

async function getUsers() {
  try {
    // pool.query devuelve [rows, fields]
    const [rows] = await pool.query("SELECT * FROM users");
    console.log("Usuarios obtenidos:", rows);
  } catch (e) {
    console.error("Error al obtener usuarios:", e);
  }
}

app.get("/", (req: Request, res: Response) => {
  res.send("Servidor backend iniciado");
});

app.listen(PORT, () => {
  console.log(`Servidor escuchando en el puerto ${PORT}`);
  getUsers(); // Llamamos la función al iniciar
});
