import { ArrowLeft } from "lucide-react";

function ChatHeader({
  nombre,
  estado,
  onVolver
}) {

  return (
    <header className="chat-header">

      <button
        type="button"
        className="back-button"
        onClick={onVolver}
        aria-label="Volver a conversaciones"
      >
        <ArrowLeft size={22} />
      </button>

      <div className="avatar">
        {nombre[0].toUpperCase()}
      </div>

      <div className="header-info">

        <h3>{nombre}</h3>

        <div className="contact-status">

          <span
            className={`status-indicator ${
              estado === "Online" ? "online" : "offline"
            }`}
          ></span>

          <p>{estado}</p>

        </div>

      </div>

    </header>
  );
}

export default ChatHeader;