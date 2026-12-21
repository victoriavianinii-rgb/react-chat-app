import ChatItem from "./ChatItem.jsx";

function Sidebar() {
  return (
    <aside className="sidebar">

      <h2>Chats</h2>

      <button className="new-chat-button">
        + Nuevo chat
      </button>

      <div className="chat-list">
        <ChatItem nombre="Sofía" estado="Online" />
        <ChatItem nombre="Martín" estado="Offline" />
        <ChatItem nombre="Lucía" estado="Online" />
      </div>

    </aside>
  );
}

export default Sidebar;