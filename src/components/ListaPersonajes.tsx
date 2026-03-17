import { IPersonaje } from "../Interfaces/IPersonaje";
import TarjetaPersonaje from "./TarjetaPersonaje";

interface Props {
  personajes: IPersonaje[];
}

export const ListaPersonajes = ({ personajes }: Props) => {
  return (
    <div className="container mt-4">
      <div className="row g-3">
        {personajes.map((p) => (
          <div className="col-6 col-md-3 col-lg-2" key={p.id}>
            <TarjetaPersonaje personaje={p} />
          </div>
        ))}
      </div>
    </div>
  );
};
