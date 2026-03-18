import { useEffect, useState } from "react";
import { IPersonaje } from "../Interfaces/IPersonaje";
import { obtenerTodosLosPersonajes } from "../services/PersonajesService";
import TarjetaJuego from "../components/TarjetaJuego";
import "../estilos/juego.css";

interface ICarta {
  id: number;
  imagen: string;
  volteada: boolean;
  encontrada: boolean;
}

function Juego() {
  const [cartas, setCartas] = useState<ICarta[]>([]);
  const [seleccionadas, setSeleccionadas] = useState<ICarta[]>([]);
  const [nivel, setNivel] = useState<"facil" | "medio" | "dificil">("facil");
  const [contador, setContador] = useState<number>(0);
  const [ganador, setGanador] = useState(false);

  const prepararCartas = (personajes: IPersonaje[]) => {
    let cantidad = 6; // fácil = 12 cartas
    if (nivel === "medio") cantidad = 12; // 24 cartas
    if (nivel === "dificil") cantidad = 18; // 36 cartas

    const seleccionados = personajes.slice(0, cantidad);

    const duplicadas: ICarta[] = [...seleccionados, ...seleccionados].map(
      (p, i) => ({
        id: i,
        imagen: p.image,
        volteada: false,
        encontrada: false,
      }),
    );

    return duplicadas.sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    const cargar = async () => {
      const data = await obtenerTodosLosPersonajes();
      const cartasJuego = prepararCartas(data);
      setCartas(cartasJuego);
      setSeleccionadas([]);
      setContador(0);
    };
    cargar();
  }, [nivel]);
  const voltearCarta = (carta: ICarta) => {
    if (seleccionadas.length === 2) return;
    if (carta.volteada || carta.encontrada) return;

    const nuevasCartas = cartas.map((c) =>
      c.id === carta.id ? { ...c, volteada: true } : c,
    );

    setCartas(nuevasCartas);
    setSeleccionadas((prev) => [...prev, carta]);
  };

  useEffect(() => {
    if (seleccionadas.length === 2) {
      const [c1, c2] = seleccionadas;

      if (c1.imagen === c2.imagen) {
        setCartas((prev) =>
          prev.map((c) =>
            c.imagen === c1.imagen ? { ...c, encontrada: true } : c,
          ),
        );
      } else {
        setTimeout(() => {
          setContador(contador + 1);
          setCartas((prev) =>
            prev.map((c) =>
              c.id === c1.id || c.id === c2.id ? { ...c, volteada: false } : c,
            ),
          );
        }, 500);
      }
      setSeleccionadas([]);
    }
  }, [seleccionadas]);

  useEffect(() => {
    if (cartas.length > 0 && cartas.every((c) => c.encontrada)) {
      setGanador(true);
    }
  }, [cartas]);

  return (
    <div className="container py-3">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3>Turnos: {contador}</h3>
        <div className="d-flex gap-2">
          <button
            className={`btn btn-neon ${nivel === "facil" ? "active" : ""}`}
            onClick={() => setNivel("facil")}
          >
            Fácil
          </button>
          <button
            className={`btn btn-neon ${nivel === "medio" ? "active" : ""}`}
            onClick={() => setNivel("medio")}
          >
            Medio
          </button>
          <button
            className={`btn btn-neon ${nivel === "dificil" ? "active" : ""}`}
            onClick={() => setNivel("dificil")}
          >
            Difícil
          </button>
        </div>
      </div>
      {ganador && (
        <div className="ganador-overlay">
          <h2>¡Ganaste!</h2>
          <button
            className="btn btn-neon"
            onClick={() => window.location.reload()}
          >
            Jugar de nuevo
          </button>
        </div>
      )}

      {/* 🔹 cuadrícula de cartas */}
      <div className="row g-2 justify-content-center">
        {cartas.map((carta) => (
          <div
            key={carta.id}
            className={`col-${nivel === "facil" ? "3" : nivel === "medio" ? "2" : "2"}`}
          >
            <TarjetaJuego
              volteada={carta.volteada}
              imagen={carta.imagen}
              cambiarEstado={() => voltearCarta(carta)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Juego;
