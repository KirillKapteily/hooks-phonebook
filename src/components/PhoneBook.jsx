import { useState } from "react";
import { nanoid } from "nanoid";

export default function PhoneBook() {
    const [contactList, setContactList] = useState([]);
    const [filteredList, setFilteredList] = useState([]);
    const [filter, setFilter] = useState("");
    const [name, setName] = useState("");
    const [number, setNumber] = useState("");

    const hanndleSubmit = (event) => {
        event.preventDefault();

        const contact = {
            id: nanoid(),
            name: name,
            number: number
        }

        setContactList(c => [...c, contact])
    }

    const filterContacts = () => {
        const filteredConts = contactList.filter(contact => contact.name.toLocaleLowerCase().includes(filter.toLocaleLowerCase()));
        console.log(filteredConts);
        console.log("cont list", contactList);
        console.log(filter);
        
        setFilteredList(filteredConts)
    }

    const delContact = (id) => {
        const updatedContacts = contactList.filter((contact) => contact.id !== id);
        setContactList(updatedContacts)
    }

    return (
        <div>
            <h2>Phone Book</h2>
            <h3>Name</h3>
            <form onSubmit={hanndleSubmit}>
                <input
                    type="text"
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    pattern="^[a-zA-Za-яА-Я]+(([' -][a-zA-Za-яА-Я ])?[a-zA-Za-яА-Я]*)*$"
                    title="Name may contain only letters, apostrophe, dash and spaces. For example Adrian, Jacob Mercer, Charles de Batz de Castelmore d'Artagnan"
                    required
                />
                <button type="submit">Add</button>
            </form>

            <h3>Number</h3>
            <form onSubmit={hanndleSubmit}>
                <input
                    type="tel"
                    name="number"
                    value={number}
                    onChange={(event) => setNumber(event.target.value)}
                    pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
                    title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                    required
                />
                <button type="submit">Add</button>
            </form>
            <div>
                <div>
                    <h2>Filter</h2>
                    <input type="text"
                        placeholder="search"
                        value={filter}
                        onChange={(event) => setFilter(event.target.value)}
                    />
                    <button onClick={filterContacts}>Search</button>
                    <ul>
                        {
                            filteredList.map(contact => {
                               return( <li key={contact.id}> {contact.name}  {contact.number} </li>)
                            })
                        }
                    </ul>
                </div>
                <h2>Contacts</h2>
                <ul>
                    {
                        contactList.map(contact => {
                            return (
                                <li key={contact.id}> {contact.name}  {contact.number} {contact.id}
                                    <button onClick={() => delContact(contact.id)}>Delete</button>
                                </li>
                            )
                        })
                    }
                </ul>
            </div>
        </div>
    )
}