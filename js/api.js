const API = "https://localhost:5001/api";

// 🔥 Helper function
async function request(url, options = {}) {
    try {
        const res = await fetch(url, options);

        if (!res.ok) {
            throw new Error(`Error: ${res.status}`);
        }

        // لو مفيش body يرجع null
        if (res.status === 204) return null;

        return await res.json();

    } catch (error) {
        console.error("API Error:", error);
        alert("Something went wrong!");
    }
}

//////////////////////////////////////////////////
// 🏨 ROOMS
//////////////////////////////////////////////////

export async function getRooms() {
    return await request(`${API}/Room`);
}

export async function addRoom(room) {
    return await request(`${API}/Room`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(room)
    });
}

export async function updateRoom(id, room) {
    return await request(`${API}/Room/${id}`, {
        method: "PUT",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(room)
    });
}

export async function deleteRoom(id) {
    return await request(`${API}/Room/${id}`, {
        method: "DELETE"
    });
}

//////////////////////////////////////////////////
// 👤 GUESTS
//////////////////////////////////////////////////

export async function getGuests() {
    return await request(`${API}/Guest`);
}

export async function addGuest(guest) {
    return await request(`${API}/Guest`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guest)
    });
}

export async function updateGuest(id, guest) {
    return await request(`${API}/Guest/${id}`, {
        method: "PUT",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(guest)
    });
}

export async function deleteGuest(id) {
    return await request(`${API}/Guest/${id}`, {
        method: "DELETE"
    });
}

//////////////////////////////////////////////////
// 📅 BOOKINGS
//////////////////////////////////////////////////

export async function getBookings() {
    return await request(`${API}/Booking`);
}

export async function addBooking(booking) {
    return await request(`${API}/Booking`, {
        method: "POST",
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(booking)
    });
}

export async function deleteBooking(id) {
    return await request(`${API}/Booking/${id}`, {
        method: "DELETE"
    });
}

//////////////////////////////////////////////////
// 🏢 FLOORS
//////////////////////////////////////////////////

export async function getFloors() {
    return await request(`${API}/Floor`);
}