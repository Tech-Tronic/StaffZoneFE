async function loadGuests(){

const guests = await getGuests()

const table = document.getElementById("guestsTable")

table.innerHTML=""

guests.forEach(g=>{

table.innerHTML +=`

<tr>

<td>${g.id}</td>
<td>${g.firstName}</td>
<td>${g.lastName}</td>
<td>${g.email}</td>
<td>${g.phone}</td>

<td>

<button class="action-btn edit-btn">

Edit

</button>

<button class="action-btn delete-btn"

onclick="deleteGuest(${g.id})">

Delete

</button>

</td>

</tr>

`

})

}

async function createGuest(){

const guest={

firstName:document.getElementById("firstName").value,
lastName:document.getElementById("lastName").value,
email:document.getElementById("email").value,
phone:document.getElementById("phone").value

}

await addGuest(guest)

loadGuests()

}

async function deleteGuest(id){

await fetch(`${API}/Guest/${id}`,{

method:"DELETE"

})

loadGuests()

}

loadGuests()