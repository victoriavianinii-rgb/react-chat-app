import { useState } from "react";
import { Send } from "lucide-react";

function MessageInput({ onEnviarMensaje }) {

  const [texto, setTexto] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    if (!texto.trim()) {
      return;
    }

    onEnviarMensaje(texto.trim());

    setTexto("");
  }

  return (
    <form
      className="message-input"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        placeholder="Escribí un mensaje..."
        aria-label="Escribir mensaje"
        value={texto}
        onChange={(event) =>
          setTexto(event.target.value)
        }
      />

      <button
        type="submit"
        disabled={!texto.trim()}
        aria-label="Enviar mensaje"
        title="Enviar mensaje"
      >
        <Send size={20} />
      </button>

    </form>
  );
}

export default MessageInput;