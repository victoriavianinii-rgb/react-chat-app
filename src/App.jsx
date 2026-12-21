import { useState } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import chats from "./data/chats.js";

function App() {

  const [chatActivoId, setChatActivoId] = useState(1);

  const chatActivo = chats.find(
    (chat) => chat.id === chatActivoId
  );

  return (
    <div className="app">

      <Sidebar
        chats={chats}
        chatActivoId={chatActivoId}
        onSeleccionarChat={setChatActivoId}
      />

      <ChatWindow chat={chatActivo} />

    </div>
  );
}

export default App;