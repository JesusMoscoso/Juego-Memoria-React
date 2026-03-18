import React, { useEffect, useState } from "react";
import { IPregunta } from "../Interfaces/IPregunta";
import "../estilos/Preguntas.css"


const Preguntas = () => {
  const [preguntas, setPreguntas] = useState<IPregunta[]>([]);
  const [index, setIndex] = useState(0);
  const [respuestas, setRespuestas] = useState<string[]>([]);
  const [seleccionada, setSeleccionada] = useState<string | null>(null);
  const [puntaje, setPuntaje] = useState(0);

  const obtenerPreguntas = async () => {
    const res = await fetch(
      "https://the-trivia-api.com/v2/questions?limit=10"
    );
    const data: IPregunta[] = await res.json();
    setPreguntas(data);
  };

  const mezclarRespuestas = (pregunta: IPregunta) => {
    return [
      pregunta.correctAnswer,
      ...pregunta.incorrectAnswers,
    ].sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    obtenerPreguntas();
  }, []);

  useEffect(() => {
    if (preguntas.length > 0) {
      setRespuestas(mezclarRespuestas(preguntas[index]));
      setSeleccionada(null);
    }
  }, [preguntas, index]);

  const handleRespuesta = (resp: string) => {
    setSeleccionada(resp);
    if (resp === preguntas[index].correctAnswer) {
      setPuntaje(puntaje + 1);
    }
  };

  const siguiente = () => {
    if (index < preguntas.length - 1) {
      setIndex(index + 1);
    } else {
      alert(`🎉 Juego terminado - Puntaje: ${puntaje}`);
    }
  };

  if (preguntas.length === 0)
    return <div className="text-center mt-5">Cargando...</div>;

  const preguntaActual = preguntas[index];

  return (
    <div className="container mt-5">
      <div className="neon-card">

       
        <div className="d-flex justify-content-between mb-3">
          <span> {index + 1}/{preguntas.length}</span>
          <span> {puntaje}</span>
        </div>

      
        <h3 className="text-center mb-4">
          {preguntaActual.question.text}
        </h3>

      
        <div className="d-grid gap-3">
          {respuestas.map((resp) => {
            const esCorrecta = resp === preguntaActual.correctAnswer;
            const esSeleccionada = resp === seleccionada;

            let clase = "neon-btn";

            if (seleccionada) {
              if (esCorrecta) clase += " correct";
              else if (esSeleccionada) clase += " wrong";
            }

            return (
              <button
                key={resp}
                className={clase}
                onClick={() => handleRespuesta(resp)}
                disabled={!!seleccionada}
              >
                {resp}
              </button>
            );
          })}
        </div>

        <div className="text-center mt-4">
          <button
            className="next-btn"
            onClick={siguiente}
            disabled={!seleccionada}
          >
            Siguiente →
          </button>
        </div>
      </div>
    </div>
  );
};

export default Preguntas;