const HotelVault=(function(){
    let instance;
    function createInstance(){
        return {
            balance:parseFloat(localStorage.getItem('vault_balance'))||0,
            transactions:JSON.parse(localStorage.getItem('vault_transactions'))||[],
            addIncome(amount,room){
                this.balance+=amount;
                this.transactions.push({id:Date.now(),amount,room,date:new Date().toLocaleString()});
                this.save();
            },
            save(){localStorage.setItem('vault_balance',this.balance);localStorage.setItem('vault_transactions',JSON.stringify(this.transactions));}
        };
    }
    return {getInstance:function(){if(!instance)instance=createInstance();return instance;}};
})();

class RoomFactory{
    static create(id,floor,type,classification){
        const roomNumber=floor*100+id;
        const prices={'Single':100,'Double':200,'Triple':300,'Family':400,'VIP Family':600};
        const basePrice=prices[type]||100;
        const finalPrice=classification==='VIP'?basePrice+200:basePrice;
        return {roomNumber,floor,type,classification,price:finalPrice,status:'Available',guest:null};
    }
}
