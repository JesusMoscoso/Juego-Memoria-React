import { IPersonaje } from "../Interfaces/IPersonaje";

//servicio para optener los personajes
export const obtenerPersonajes = async (pagina = 1, nombre = "") => {

  const url = `https://rickandmortyapi.com/api/character?page=${pagina}&name=${nombre}`;

  const res = await fetch(url);
  const data = await res.json();

  return data;
};

//obtener todos los personajes
export const obtenerTodosLosPersonajes = async () => {
  let todos:IPersonaje[] = [];
  let pagina = 1;
  let totalPaginas = 1;

  do {
    const url = `https://rickandmortyapi.com/api/character?page=${pagina}`;
    const res = await fetch(url);
    const data = await res.json();

    totalPaginas = data.info.pages;

    todos = [...todos, ...data.results];
    pagina++;

  } while (pagina <= totalPaginas);

  return todos;
};