async function loadBookings(){

const bookings = await getBookings()

const table = document.getElementById("bookingsTable")

table.innerHTML=""

bookings.forEach(b=>{

table.innerHTML+=`
<tr>
<td>${b.id}</td>
<td>${b.roomId}</td>
<td>${b.guestId}</td>
<td>${b.checkInDate}</td>
<td>${b.checkOutDate}</td>
</tr>
`

})

}

async function createBooking(){

const booking={

roomId:document.getElementById("roomId").value,
guestId:document.getElementById("guestId").value,
checkInDate:document.getElementById("checkIn").value,
checkOutDate:document.getElementById("checkOut").value

}

await addBooking(booking)

loadBookings()

}

loadBookings()