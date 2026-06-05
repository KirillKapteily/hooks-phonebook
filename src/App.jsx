import { useState } from "react";
import { nanoid } from "nanoid";
import PhoneBook from "./components/PhoneBook";
import PhoneName from "./components/PhoneName";
import PhoneNumber from "./components/PhoneNumber";
import ContactList from "./components/ContactList";
import FillterContact from "./components/FillterContact";

function App() {
  const [contactList, setContactList] = useState(() => {
    const saved = localStorage.getItem("savedContacts")
    return saved ? JSON.parse(saved) : []
  });
  const [filteredList, setFilteredList] = useState([]);
  const [filter, setFilter] = useState("");
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const hanndleSubmit = (event) => {
    event.preventDefault();

    console.log("cont list", contactList);
    const contact = {
      id: nanoid(),
      name,
      number
    }

    const toSave = [...contactList, contact];

    localStorage.setItem("savedContacts", JSON.stringify(toSave))

    const names = contactList.map(contact => contact.name);

    if (names.includes(contact.name)) { alert(`The contact with the name '${name}' is already here!`); return }

    setContactList(c => [...c, contact])
  }

  const filterContacts = () => {
    const filteredConts = contactList.filter(contact => contact.name.toLocaleLowerCase().includes(filter.toLocaleLowerCase()));
    setFilteredList(filteredConts)
  }

  const delContact = (id) => {
    const updatedContacts = contactList.filter((contact) => contact.id !== id);
    setContactList(updatedContacts)
  }

  return (
    <>
      <form onSubmit={hanndleSubmit}>
        <PhoneName name={name} setName={setName} />
        <PhoneNumber number={number} setNumber={setNumber} />

        <button type="submit">Add</button>
      </form>

      <ContactList contactList={contactList} delContact={delContact} />
      <FillterContact filteredList={filteredList} filter={filter} filterContacts={filterContacts} setFilter={setFilter} />
    </>
  )
}

export default App
