import ReactCardFlip from "react-card-flip";
import back from "../assets/image.png";
import "../estilos/Tarjeta.css";

interface PropsCartaJuego {
  volteada: boolean;
  imagen: string;
  cambiarEstado: () => void;
}

const TarjetaJuego = ({ volteada, imagen, cambiarEstado }: PropsCartaJuego) => {
  return (
    <ReactCardFlip isFlipped={volteada} flipDirection="horizontal">
      {/* Reverso */}
      <div
        key="reverso"
        className="card carta-neon"
        onClick={cambiarEstado}
        style={{
          width: "150px", // ancho fijo
          height: "200px", // alto fijo
          borderRadius: "10%",
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        <img
          src={back}
          alt="reverso"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover", // asegura que llene todo el contenedor sin deformarse
          }}
        />
      </div>

      {/* Frente */}
      <div
        key="frente"
        className="card carta-neon"
        onClick={cambiarEstado}
        style={{
          width: "150px",
          height: "200px",
          borderRadius: "10%",
          overflow: "hidden",
          cursor: "pointer",
        }}
      >
        <img
          src={imagen}
          alt="frente"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </div>
    </ReactCardFlip>
  );
};

export default TarjetaJuego;
