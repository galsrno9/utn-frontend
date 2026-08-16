import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useChats } from "../context/ChatContext.jsx";

function Chats() {
  const { chats } = useChats();

  const [selectedChat, setSelectedChat] = useState(null);
  const [message, setMessage] = useState("");

  const [searchParams, setSearchParams] = useSearchParams();

  const buscar = searchParams.get("buscar") || "";

  const filteredChats = chats.filter((chat) =>
    chat.toLowerCase().includes(buscar.toLowerCase())
  );

  function handleSearch(event) {
    const value = event.target.value;

    if (value) {
      setSearchParams({ buscar: value });
    } else {
      setSearchParams({});
    }
  }

  function handleSendMessage(event) {
    event.preventDefault();

    if (message.trim() === "") {
      return;
    }

    setMessage("");
  }

  return (
    <main className="chat-page">
      <section className="chat-list">
        <h1>Conversaciones</h1>

        <form>
          <label htmlFor="search">Buscar conversación</label>

          <input
            id="search"
            type="search"
            value={buscar}
            onChange={handleSearch}
            placeholder="Buscar..."
          />
        </form>

        <div className="conversation-list">
          {filteredChats.map((chat) => (
            <button
              key={chat}
              className="conversation-button"
              onClick={() => setSelectedChat(chat)}
            >
              {chat}
            </button>
          ))}
        </div>
      </section>

      <section className="conversation">
        {selectedChat ? (
          <>
            <h2>{selectedChat}</h2>

            <div className="messages">
              <p className="message received">
                ¡Hola! Esta es una conversación de prueba.
              </p>

              <p className="message sent">
                ¡Buenas! Todo bien.
              </p>
            </div>

            <form onSubmit={handleSendMessage} className="message-form">
              <label htmlFor="message">Mensaje</label>

              <input
                id="message"
                type="text"
                value={message}
                onChange={(event) => setMessage(event.target.value)}
                placeholder="Escribí un mensaje..."
              />

              <button type="submit">Enviar</button>
            </form>
          </>
        ) : (
          <div className="empty-conversation">
            <h2>Seleccioná una conversación</h2>
            <p>
              Elegí un contacto de la lista para comenzar a chatear.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}

export default Chats;