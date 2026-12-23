import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";

function MessageList({ mensajes }) {

  const listaRef = useRef(null);

  useEffect(() => {

    if (listaRef.current) {
      listaRef.current.scrollTop =
        listaRef.current.scrollHeight;
    }

  }, [mensajes]);

  return (
    <div
      className="message-list"
      ref={listaRef}
    >

      {mensajes.length === 0 ? (

        <div className="empty-chat">

          <div className="empty-chat-icon">
            <MessageCircle size={32} />
          </div>

          <h3>Todavía no hay mensajes</h3>

          <p>¡Iniciá la conversación!</p>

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