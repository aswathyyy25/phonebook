const contactList = document.getElementById("contactList");
const viewBtn = document.getElementById("viewBtn");
const addBtn = document.getElementById("addBtn");
const searchInput = document.getElementById("search");

let contacts = [];

// Fetch Contacts
async function fetchContacts() {

    try {

        const response =
        await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if(!response.ok){
            throw new Error("Failed to fetch contacts");
        }

        contacts = await response.json();

        displayContacts(contacts);

    }

    catch(error){

        alert(error.message);

    }

}

// Display Contacts
function displayContacts(data){

    contactList.innerHTML = "";

    data.forEach(contact => {

        const li = document.createElement("li");

        li.innerHTML = `
        <strong>${contact.name}</strong>
        <br>
        Phone:
        ${contact.phone}
        <br><br>

        <button onclick="editContact(${contact.id})">
        Edit
        </button>

        <button onclick="deleteContact(${contact.id})">
        Delete
        </button>
        `;

        contactList.appendChild(li);

    });

}

// Add Contact
addBtn.addEventListener("click", () => {

    const name =
    document.getElementById("name").value;

    const phone =
    document.getElementById("phone").value;

    if(name === "" || phone === ""){
        alert("Enter all fields");
        return;
    }

    const newContact = {

        id: Date.now(),
        name,
        phone

    };

    contacts.push(newContact);

    displayContacts(contacts);

    document.getElementById("name").value="";
    document.getElementById("phone").value="";
});

// Delete Contact
function deleteContact(id){

    contacts =
    contacts.filter(
        contact => contact.id !== id
    );

    displayContacts(contacts);
}

// Update Contact
function editContact(id){

    const contact =
    contacts.find(
        contact => contact.id === id
    );

    const newName =
    prompt(
        "Enter New Name",
        contact.name
    );

    const newPhone =
    prompt(
        "Enter New Phone",
        contact.phone
    );

    if(newName && newPhone){

        contact.name = newName;
        contact.phone = newPhone;

        displayContacts(contacts);

    }
}

// Search Contact
searchInput.addEventListener("keyup", () => {

    const searchValue =
    searchInput.value.toLowerCase();

    const filteredContacts =
    contacts.filter(contact =>

        contact.name
        .toLowerCase()
        .includes(searchValue)

        ||

        contact.phone
        .toLowerCase()
        .includes(searchValue)

    );

    displayContacts(filteredContacts);

});

// View Contacts
viewBtn.addEventListener(
    "click",
    fetchContacts
);