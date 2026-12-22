import { useState } from "react";
import ChatItem from "./ChatItem.jsx";
import NewChatForm from "./NewChatForm.jsx";

function Sidebar({
  chats,
  chatActivoId,
  onSeleccionarChat,
  onCrearChat
}) {

  const [mostrarFormulario, setMostrarFormulario] =
    useState(false);

  function crearChat(nombre) {
    onCrearChat(nombre);
    setMostrarFormulario(false);
  }

  return (
    <aside className="sidebar">

      <h2>Chats</h2>

      <button
        type="button"
        className="new-chat-button"
        onClick={() =>
          setMostrarFormulario(!mostrarFormulario)
        }
      >
        + Nuevo chat
      </button>

      {mostrarFormulario && (
        <NewChatForm
          onCrearChat={crearChat}
          onCancelar={() =>
            setMostrarFormulario(false)
          }
        />
      )}

      <div className="chat-list">

        {chats.map((chat) => (
          <ChatItem
            key={chat.id}
            nombre={chat.nombre}
            estado={chat.estado}
            activo={chat.id === chatActivoId}
            onSeleccionar={() =>
              onSeleccionarChat(chat.id)
            }
          />
        ))}

      </div>

    </aside>
  );
}

export default Sidebar;