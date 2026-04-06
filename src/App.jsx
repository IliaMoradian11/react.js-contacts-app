import Header from "./components/Header";
import Contacts from "./components/Contacts";
import ContactsList from "./components/ContactsList";
import { useState } from "react";

function App() {
  const [contactsList, setContactsList] = useState([]);
  return (
    <>
      <Header />
      <Contacts contacts={contactsList} setContacts={setContactsList} />
      <ContactsList contacts={contactsList} setContacts={setContactsList} />
    </>
  );
}

export default App;
