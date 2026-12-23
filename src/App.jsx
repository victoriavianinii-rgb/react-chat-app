import { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import chatsIniciales from "./data/chats.js";

function App() {

  const [chats, setChats] = useState(() => {

    try {

      const chatsGuardados =
        localStorage.getItem("chats");

      if (chatsGuardados) {

        const datos = JSON.parse(chatsGuardados);

        if (Array.isArray(datos) && datos.length > 0) {
          return datos;
        }
      }

    } catch (error) {

      console.error(
        "Error al recuperar los chats:",
        error
      );
    }

    return chatsIniciales;
  });

  const [chatActivoId, setChatActivoId] =
    useState(chats[0].id);

  const [mostrarChatMobile, setMostrarChatMobile] =
    useState(false);

  const chatActivo = chats.find(
    (chat) => chat.id === chatActivoId
  );

  useEffect(() => {

    try {

      localStorage.setItem(
        "chats",
        JSON.stringify(chats)
      );

    } catch (error) {

      console.error(
        "Error al guardar los chats:",
        error
      );
    }

  }, [chats]);

  function seleccionarChat(chatId) {
    setChatActivoId(chatId);
    setMostrarChatMobile(true);
  }

  function crearChat(nombre) {

    const nuevoChat = {
      id: crypto.randomUUID(),
      nombre: nombre,
      estado: "Online",
      mensajes: []
    };

    setChats((chatsAnteriores) => [
      ...chatsAnteriores,
      nuevoChat
    ]);

    seleccionarChat(nuevoChat.id);
  }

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
    <div
      className={`app ${
        mostrarChatMobile ? "mobile-chat-open" : ""
      }`}
    >

      <Sidebar
        chats={chats}
        chatActivoId={chatActivoId}
        onSeleccionarChat={seleccionarChat}
        onCrearChat={crearChat}
      />

      <ChatWindow
        chat={chatActivo}
        onEnviarMensaje={enviarMensaje}
        onVolver={() => setMostrarChatMobile(false)}
      />

    </div>
  );
}

export default App;