import { abrirConexion } from "@/lib/db"

export type Aula = {
  id: number
  nombre: string
  capacidad: number
  ubicacion: string
  recursos_disponibles: string
  estado: string
}

export async function obtenerAulas() {
  const conexion = await abrirConexion()

  try {
    const [filas] = await conexion.execute(
      "SELECT id, titulo, descripcion FROM tareas ORDER BY id DESC",
    )

    return filas as Aula[]
  } finally {
    await conexion.end()
  }
}

export async function insertarTarea(titulo: string, descripcion: string) {
  const conexion = await abrirConexion()

  try {
    await conexion.execute(
      "INSERT INTO tareas (titulo, descripcion) VALUES (?, ?)",
      [titulo, descripcion],
    )
  } finally {
    await conexion.end()
  }
}