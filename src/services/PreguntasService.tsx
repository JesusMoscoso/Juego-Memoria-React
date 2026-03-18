import { IPregunta } from "../Interfaces/IPregunta";

//servicio para obtener todas las preguntas
export const obtenerPreguntas = async () => {
  const url = `https://the-trivia-api.com/v2/questions?limit=50`;
  const res = await fetch(url);
  const data: IPregunta[] = await res.json();
  return data;
};
