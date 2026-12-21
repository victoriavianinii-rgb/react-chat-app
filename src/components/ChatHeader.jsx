function ChatHeader({ nombre, estado }) {
  return (
    <header className="chat-header">

      <div className="avatar">
        {nombre[0]}
      </div>

      <div>
        <h3>{nombre}</h3>
        <p>{estado}</p>
      </div>

    </header>
  );
}

export default ChatHeader;