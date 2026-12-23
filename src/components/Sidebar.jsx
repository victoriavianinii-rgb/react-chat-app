import { useState } from "react";
import { MessagesSquare, Plus, Search } from "lucide-react";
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

  const [busqueda, setBusqueda] = useState("");

  const chatsFiltrados = chats.filter((chat) =>
    chat.nombre.toLowerCase().includes(
      busqueda.trim().toLowerCase()
    )
  );

  function crearChat(nombre) {
    onCrearChat(nombre);
    setMostrarFormulario(false);
    setBusqueda("");
  }

  return (
    <aside className="sidebar">

      <div className="brand">
        <div className="brand-icon">
          <MessagesSquare size={22} />
        </div>

        <h1>luma.</h1>
      </div>

      <div className="sidebar-heading">

        <h2>Mensajes</h2>

        <button
          type="button"
          className="new-chat-button"
          aria-label="Nuevo chat"
          title="Nuevo chat"
          onClick={() =>
            setMostrarFormulario(!mostrarFormulario)
          }
        >
          <Plus size={20} />
        </button>

      </div>

      {mostrarFormulario && (
        <NewChatForm
          onCrearChat={crearChat}
          onCancelar={() =>
            setMostrarFormulario(false)
          }
        />
      )}

      <div className="search-box">

        <Search size={18} />

        <input
          type="text"
          placeholder="Buscar conversaciones"
          aria-label="Buscar conversaciones"
          value={busqueda}
          onChange={(event) =>
            setBusqueda(event.target.value)
          }
        />

      </div>

      <div className="chat-list">

        {chatsFiltrados.map((chat) => (
          <ChatItem
            key={chat.id}
            nombre={chat.nombre}
            estado={chat.estado}
            activo={chat.id === chatActivoId}
            ultimoMensaje={
              chat.mensajes.at(-1)?.texto ||
              "Iniciá una conversación"
            }
            onSeleccionar={() =>
              onSeleccionarChat(chat.id)
            }
          />
        ))}

        {chatsFiltrados.length === 0 && (
          <p className="no-results">
            No se encontraron conversaciones.
          </p>
        )}

      </div>

      <div className="sidebar-footer">
        <span className="footer-dot"></span>
        Luma · Chat App
      </div>

    </aside>
  );
}

export default Sidebar;