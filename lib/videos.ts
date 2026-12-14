// Vídeos de ejemplo de la portada (sección «Ejemplos»).
//
// Para poner un vídeo, rellena UNA de estas dos cosas en su ficha:
//   - archivo: copia el .mp4 en public/videos/ y pon aquí "/videos/nombre.mp4" (y, si quieres, poster: "/videos/nombre.jpg")
//   - youtube: el identificador del vídeo de YouTube (lo que va después de «v=» o de «shorts/»)
// Mientras no tenga ninguna de las dos, la ficha muestra «Vídeo en preparación».

export type VideoEjemplo = {
  id: string;
  titulo: string;
  texto: string;
  archivo?: string;
  poster?: string;
  youtube?: string;
};

export const VIDEOS: VideoEjemplo[] = [
  { id: "citas", titulo: "Reservar una cita", texto: "El cliente llama, el agente mira los huecos libres y deja la cita anotada." },
  { id: "consultas", titulo: "Preguntas de siempre", texto: "Horarios, dirección o qué servicios ofrecéis, sin interrumpir a nadie del equipo." },
  { id: "estado", titulo: "¿Cómo va lo mío?", texto: "El agente consulta el estado de un pedido o una reparación y se lo dice al momento." },
  { id: "persona", titulo: "Pasar con una persona", texto: "Cuando hace falta alguien del equipo, toma los datos y deja el aviso con el resumen." },
];
