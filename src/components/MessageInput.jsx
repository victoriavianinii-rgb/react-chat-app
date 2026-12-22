import { useState } from "react";

function MessageInput({ onEnviarMensaje }) {

  const [texto, setTexto] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    if (texto.trim() === "") {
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
        value={texto}
        onChange={(event) => setTexto(event.target.value)}
      />

      <button
        type="submit"
        disabled={texto.trim() === ""}
      >
        Enviar
      </button>

    </form>
  );
}

export default MessageInput;