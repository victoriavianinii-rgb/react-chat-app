import ChatItem from "./ChatItem.jsx";

function Sidebar({ chats }) {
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
          />
        ))}

      </div>

    </aside>
  );
}

export default Sidebar;