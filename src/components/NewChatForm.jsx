import { useState } from "react";

function NewChatForm({ onCrearChat, onCancelar }) {

  const [nombre, setNombre] = useState("");

  function handleSubmit(event) {

    event.preventDefault();

    if (!nombre.trim()) {
      return;
    }

    onCrearChat(nombre.trim());

    setNombre("");
  }

  return (
    <form
      className="new-chat-form"
      onSubmit={handleSubmit}
    >

      <input
        type="text"
        placeholder="Nombre del contacto"
        value={nombre}
        onChange={(event) =>
          setNombre(event.target.value)
        }
        maxLength={50}
        autoFocus
      />

      <button
        type="submit"
        disabled={!nombre.trim()}
      >
        Crear chat
      </button>

      <button
        type="button"
        onClick={onCancelar}
      >
        Cancelar
      </button>

    </form>
  );
}

export default NewChatForm;