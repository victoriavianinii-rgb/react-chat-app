import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import chatsIniciales from "./data/chats.js";

function App() {

  const [chats, setChats] = useState(chatsIniciales);

  const [chatActivoId, setChatActivoId] = useState(1);

  const chatActivo = chats.find(
    (chat) => chat.id === chatActivoId
  );

  function agregarMensaje(chatId, mensaje) {

    setChats((chatsAnteriores) =>
      chatsAnteriores.map((chat) =>
        chat.id === chatId
          ? {
              ...chat,
              mensajes: [...chat.mensajes, mensaje]
            }
          : chat
      )
    );
  }

  function enviarMensaje(texto) {

    const chatId = chatActivoId;

    const nuevoMensaje = {
      id: crypto.randomUUID(),
      texto: texto,
      tipo: "sent"
    };

    agregarMensaje(chatId, nuevoMensaje);

    setTimeout(() => {

      const respuesta = {
        id: crypto.randomUUID(),
        texto: "¡Gracias por tu mensaje!",
        tipo: "received"
      };

      agregarMensaje(chatId, respuesta);

    }, 2000);
  }

  return (
    <div className="app">

      <Sidebar
        chats={chats}
        chatActivoId={chatActivoId}
        onSeleccionarChat={setChatActivoId}
      />

      <ChatWindow
        chat={chatActivo}
        onEnviarMensaje={enviarMensaje}
      />

    </div>
  );
}

export default App;