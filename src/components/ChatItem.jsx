function ChatItem({ nombre, estado }) {
  return (
    <div className="chat-item">
      <div className="avatar">
        {nombre[0]}
      </div>

      <div className="chat-info">
        <h3>{nombre}</h3>
        <p>{estado}</p>
      </div>
    </div>
  );
}

export default ChatItem;