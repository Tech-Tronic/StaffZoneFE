function loadRooms(){

const container = document.getElementById("roomsContainer")

container.innerHTML = ""

rooms.forEach(room => {

container.innerHTML += `

<div class="room-card">

<h3>Room ${room.roomNumber}</h3>

<p>Type: ${room.type}</p>
<p>Size: ${room.size}</p>
<p>Floor: ${room.floorId}</p>

<span class="${room.status === 'Available' ? 'badge badge-available' : 'badge badge-booked'}">

${room.status}

</span>

<br><br>

<button class="btn btn-primary" onclick="bookRoom(${room.id})">

Book

</button>

<button class="btn btn-warning" onclick="editRoom(${room.id})">

Edit

</button>

<button class="btn btn-danger" onclick="deleteRoom(${room.id})">

Delete

</button>

</div>

`

})

}

function createRoom(){

const room = {

id: Date.now(),

roomNumber: document.getElementById("roomNumber").value,
type: document.getElementById("type").value,
size: document.getElementById("size").value,
floorId: document.getElementById("floorId").value,
status: "Available"

}

rooms.push(room)

saveRooms()

loadRooms()
updateDashboard()

}

function deleteRoom(id){

rooms = rooms.filter(r => r.id !== id)

saveRooms()

loadRooms()
updateDashboard()

}

function editRoom(id){

const room = rooms.find(r => r.id === id)

const newNumber = prompt("Room Number", room.roomNumber)
const newType = prompt("Type", room.type)

room.roomNumber = newNumber
room.type = newType

saveRooms()

loadRooms()

}

function bookRoom(id){

const room = rooms.find(r => r.id === id)

room.status = "Booked"

saveRooms()

loadRooms()

}

loadRooms()