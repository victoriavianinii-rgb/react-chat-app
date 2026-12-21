const chats = [
  {
    id: 1,
    nombre: "Sofía",
    estado: "Online",
    mensajes: [
      {
        id: 1,
        texto: "¡Hola, Sofía!",
        tipo: "sent"
      },
      {
        id: 2,
        texto: "¡Hola! ¿Cómo estás?",
        tipo: "received"
      }
    ]
  },
  {
    id: 2,
    nombre: "Martín",
    estado: "Offline",
    mensajes: [
      {
        id: 1,
        texto: "¿Nos juntamos mañana?",
        tipo: "received"
      },
      {
        id: 2,
        texto: "¡Sí, perfecto!",
        tipo: "sent"
      }
    ]
  },
  {
    id: 3,
    nombre: "Lucía",
    estado: "Online",
    mensajes: [
      {
        id: 1,
        texto: "¿Terminaste el trabajo de React?",
        tipo: "received"
      },
      {
        id: 2,
        texto: "Estoy trabajando en eso.",
        tipo: "sent"
      }
    ]
  }
];

export default chats;