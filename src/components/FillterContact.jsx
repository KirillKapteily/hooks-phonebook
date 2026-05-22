export default function FillterContact({ filteredList, filter, filterContacts, setFilter }) {
    return (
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
                        return (<li key={contact.id}> {contact.name}  {contact.number} </li>)
                    })
                }
            </ul>
        </div>
    )
}