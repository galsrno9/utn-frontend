import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Chats from "./pages/Chats";
import Contacts from "./pages/Contacts";
import AddContact from "./pages/AddContact";
import Navbar from "./components/Navbar";

function App() {
  return (
    <BrowserRouter>
      <Navbar/>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/chats" element={<Chats />} />
        <Route path="/contactos" element={<Contacts />} />
        <Route path="/agregar" element={<AddContact />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;