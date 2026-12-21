function MessageList({ mensajes }) {
  return (
    <div className="message-list">

      {mensajes.map((mensaje) => (
        <div
          key={mensaje.id}
          className={`message ${mensaje.tipo}`}
        >
          {mensaje.texto}
        </div>
      ))}

    </div>
  );
}

export default MessageList;