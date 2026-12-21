import ChatHeader from "./ChatHeader.jsx";
import MessageList from "./MessageList.jsx";
import MessageInput from "./MessageInput.jsx";

function ChatWindow() {
  return (
    <section className="chat-window">

      <ChatHeader nombre="Sofía" estado="Online" />

      <MessageList />

      <MessageInput />

    </section>
  );
}

export default ChatWindow;