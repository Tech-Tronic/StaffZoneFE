async function loadFloors(){

const floors = await getFloors()

const table = document.getElementById("floorsTable")

table.innerHTML=""

floors.forEach(f=>{

table.innerHTML+=`
<tr>
<td>${f.id}</td>
<td>${f.floorNumber}</td>
<td>${f.roomsCount}</td>
</tr>
`

})

}

loadFloors()