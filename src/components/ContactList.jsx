export default function ContactList({ contactList, delContact }) {
    return (
        <ul>
            {
                contactList.map(contact => {
                    return (
                        <li key={contact.id}> {contact.name}  {contact.number} 
                            <button onClick={() => delContact(contact.id)}>Delete</button>
                        </li>
                    )
                })
            }
        </ul>
    )
}