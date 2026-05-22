export default function PhoneNumber({number, setNumber}) {
    
    return(
        <div>
            <h3>Number</h3>
                <input
                    type="tel"
                    name="number"
                    value={number}
                    onChange={(event) => setNumber(event.target.value)}
                    pattern="\+?\d{1,4}?[-.\s]?\(?\d{1,3}?\)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{1,9}"
                    title="Phone number must be digits and can contain spaces, dashes, parentheses and can start with +"
                    required
                />     
        </div>
    )
}