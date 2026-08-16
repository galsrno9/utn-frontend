import { useChats } from "../context/ChatContext.jsx";

function Contacts() {
  const { chats } = useChats();

  return (
    <main>
      <h1>Contactos</h1>

      <p>Contactos disponibles en ChatApp:</p>

      <ul>
        {chats.map((chat) => (
          <li key={chat}>{chat}</li>
        ))}
      </ul>
    </main>
  );
}

export default Contacts;