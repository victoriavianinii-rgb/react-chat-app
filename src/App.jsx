import "./App.css";
import Sidebar from "./components/Sidebar.jsx";
import ChatWindow from "./components/ChatWindow.jsx";
import chats from "./data/chats.js";

function App() {
  return (
    <div className="app">

      <Sidebar chats={chats} />

      <ChatWindow chat={chats[0]} />

    </div>
  );
}

export default App;