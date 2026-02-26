class RoomRepository{
    constructor(){
        this.rooms=JSON.parse(localStorage.getItem('hotel_rooms'))||this.initDefaultRooms();
    }
    initDefaultRooms(){
        const initialRooms=[];
        for(let f=1;f<=5;f++){
            for(let r=1;r<=4;r++){
                const type=r===4?'Family':(r===3?'Triple':(r===2?'Double':'Single'));
                const room=RoomFactory.create(r,f,type,f===5?'VIP':'Basic');
                initialRooms.push(room);
            }
        }
        this.save(initialRooms);
        return initialRooms;
    }
    save(rooms){localStorage.setItem('hotel_rooms',JSON.stringify(rooms));this.rooms=rooms;}
    getAll(){return this.rooms;}
}

const RoomManager={repo:new RoomRepository(),
updateStatus(roomNumber,newStatus){
    const rooms=this.repo.getAll();
    const room=rooms.find(r=>r.roomNumber===roomNumber);
    if(room){room.status=newStatus;if(newStatus==='Reserved'){HotelVault.getInstance().addIncome(room.price,room.roomNumber);}this.repo.save(rooms);}
}};
