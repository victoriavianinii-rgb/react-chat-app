import ChatItem from "./ChatItem.jsx";

function Sidebar({
  chats,
  chatActivoId,
  onSeleccionarChat
}) {
  return (
    <aside className="sidebar">

      <h2>Chats</h2>

      <button className="new-chat-button">
        + Nuevo chat
      </button>

      <div className="chat-list">

        {chats.map((chat) => (
          <ChatItem
            key={chat.id}
            nombre={chat.nombre}
            estado={chat.estado}
            activo={chat.id === chatActivoId}
            onSeleccionar={() => onSeleccionarChat(chat.id)}
          />
        ))}

      </div>

    </aside>
  );
}

export default Sidebar;