import { useEffect, useState } from "react";
import { obtenerPersonajes } from "../services/PersonajesService";
import { ListaPersonajes } from "../components/ListaPersonajes";

function ListaPerso() {

  const [personajes, setPersonajes] = useState([]);
  const [pagina, setPagina] = useState(1);
  const [busqueda, setBusqueda] = useState("");

  useEffect(() => {

    const cargar = async () => {
      const data = await obtenerPersonajes(pagina, busqueda);
      setPersonajes(data.results);
    };

    cargar();

  }, [pagina, busqueda]);

  return (
    <div className="container">
      <input
        type="text"
        className="form-control mt-4"
        placeholder="Buscar personaje..."
        value={busqueda}
        onChange={(e) => {
          setBusqueda(e.target.value);
          setPagina(1);
        }}
      />

      <ListaPersonajes personajes={personajes} />

      <div className="d-flex justify-content-center gap-2 my-4">
        <button
          className="btn btn-outline-primary"
          onClick={() => setPagina((p) => p - 1)}
        >
          ←
        </button>

        <span>Página {pagina}</span>

        <button
          className="btn btn-outline-primary"
          onClick={() => setPagina((p) => p + 1)}
        >
          →
        </button>
      </div>

    </div>
  );
}

export default ListaPerso;