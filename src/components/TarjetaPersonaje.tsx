import { IPersonaje } from "../Interfaces/IPersonaje";

interface Props {
  personaje: IPersonaje;
}

const TarjetaPersonaje = (props: Props) => {
  const { personaje } = props;
  return (
    <div>
      <div className="card h-100 shadow-sm text-center">
        <img src={personaje.image} className="card-img-top" />

        <div className="card-body">
          <h6>{personaje.name}</h6>

          <span
            className={`badge ${
              personaje.status === "Alive"
                ? "bg-success"
                : personaje.status === "Dead"
                  ? "bg-danger"
                  : "bg-secondary"
            }`}
          >
            {personaje.status}
          </span>
        </div>
      </div>
    </div>
  );
};

export default TarjetaPersonaje;
