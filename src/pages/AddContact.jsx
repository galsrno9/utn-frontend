import { useState } from "react";
import { useChats } from "../context/ChatContext.jsx";

function AddContact() {
  const { chats, setChats } = useChats();

  const [name, setName] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (name.trim() === "") {
      return;
    }

    setChats([...chats, name.trim()]);
    setName("");
  }

  return (
    <main>
      <section className="form-section">
        <h1>Agregar contacto</h1>

        <p>
          Agregá un nuevo contacto para que aparezca en tus conversaciones.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-field">
            <label htmlFor="name">Nombre del contacto</label>

            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Ejemplo: Fedora"
              required
            />
          </div>

          <button type="submit">Agregar contacto</button>
        </form>
      </section>
    </main>
  );
}

export default AddContact;