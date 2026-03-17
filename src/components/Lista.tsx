import { ITarea } from "../Interfaces/ITarea";
import Tarjeta from "./Tarjeta";

interface Props {
  tareas: ITarea[];
  cambiarEstado: (id: number) => void;
}

const Lista = ({ tareas, cambiarEstado }: Props) => {
  return (
    <div className="container mt-4">
      <div className="row g-3">
        {tareas.map((tarea) => (
          <div className="col-6 col-md-4 col-lg-3" key={tarea.id}>
            <Tarjeta
              tarea={tarea}
              cambiarEstado={cambiarEstado}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
export default Lista;