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

  function enviarMensaje(texto) {

    const nuevoMensaje = {
      id: crypto.randomUUID(),
      texto: texto,
      tipo: "sent"
    };

    setChats((chatsAnteriores) =>
      chatsAnteriores.map((chat) =>
        chat.id === chatActivoId
          ? {
              ...chat,
              mensajes: [...chat.mensajes, nuevoMensaje]
            }
          : chat
      )
    );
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