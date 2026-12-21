function ChatItem({
  nombre,
  estado,
  activo,
  onSeleccionar
}) {
  return (
    <button
      type="button"
      className={`chat-item ${activo ? "active" : ""}`}
      onClick={onSeleccionar}
    >

      <div className="avatar">
        {nombre[0]}
      </div>

      <div className="chat-info">
        <h3>{nombre}</h3>
        <p>{estado}</p>
      </div>

    </button>
  );
}

export default ChatItem;