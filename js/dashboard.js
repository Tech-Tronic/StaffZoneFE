async function loadDashboard(){

const rooms=await getRooms()
const guests=await getGuests()
const bookings=await getBookings()
const floors=await getFloors()

roomsCount.innerText=rooms.length
guestsCount.innerText=guests.length
bookingsCount.innerText=bookings.length
floorsCount.innerText=floors.length

new Chart(document.getElementById("chart"),{

type:"bar",

data:{

labels:["Rooms","Guests","Bookings","Floors"],

datasets:[{

label:"Hotel Data",

data:[rooms.length,guests.length,bookings.length,floors.length]

}]

}

})

}

loadDashboard()


function updateDashboard(){

const rooms = JSON.parse(localStorage.getItem("rooms")) || []

document.getElementById("roomsCount").innerText = rooms.length

const booked = rooms.filter(r => r.status === "Booked").length

document.getElementById("bookingsCount").innerText = booked

}

updateDashboard()