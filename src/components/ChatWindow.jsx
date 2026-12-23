import ChatHeader from "./ChatHeader.jsx";
import MessageList from "./MessageList.jsx";
import MessageInput from "./MessageInput.jsx";

function ChatWindow({
  chat,
  onEnviarMensaje,
  onVolver
}) {

  return (
    <section className="chat-window">

      <ChatHeader
        nombre={chat.nombre}
        estado={chat.estado}
        onVolver={onVolver}
      />

      <MessageList mensajes={chat.mensajes} />

      <MessageInput
        key={chat.id}
        onEnviarMensaje={onEnviarMensaje}
      />

    </section>
  );
}

export default ChatWindow;