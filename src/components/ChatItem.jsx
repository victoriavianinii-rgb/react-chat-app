function ChatItem({
  nombre,
  estado,
  activo,
  ultimoMensaje,
  onSeleccionar
}) {

  return (
    <button
      type="button"
      className={`chat-item ${activo ? "active" : ""}`}
      onClick={onSeleccionar}
      aria-pressed={activo}
    >

      <div className="avatar">

        {nombre[0].toUpperCase()}

        <span
          className={`status-dot ${
            estado === "Online" ? "online" : "offline"
          }`}
        ></span>

      </div>

      <div className="chat-info">

        <h3>{nombre}</h3>

        <p>{ultimoMensaje}</p>

      </div>

    </button>
  );
}

export default ChatItem;