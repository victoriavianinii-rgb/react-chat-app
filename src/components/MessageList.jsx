function MessageList({ mensajes }) {

  return (
    <div className="message-list">

      {mensajes.length === 0 ? (

        <div className="empty-chat">
          <p>Todavía no hay mensajes.</p>
          <span>¡Iniciá la conversación!</span>
        </div>

      ) : (

        mensajes.map((mensaje) => (
          <div
            key={mensaje.id}
            className={`message ${mensaje.tipo}`}
          >
            {mensaje.texto}
          </div>
        ))

      )}

    </div>
  );
}

export default MessageList;