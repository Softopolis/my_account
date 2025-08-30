export default class ActionsManager {
  constructor() {
    this.actions = [];
    this.balance = 0;
  }

  addAction(action) {
    this.actions.push(action);
    this.calcBalance();
  }

  deleteAction(id) {
    let indexToDelete = this.actions.findIndex((action) => action.id == id);
    this.actions.splice(indexToDelete, 1);
    this.calcBalance();
  }

  updateAction(id, newAmount) {
    let indexToUpdate = this.actions.findIndex((action) => action.id == id);
    this.actions[indexToUpdate].amount = newAmount;
    if (newAmount < 0) this.actions[indexToUpdate].type = "expense";
    else this.actions[indexToUpdate].type = "income";
    this.calcBalance();
  }

  //* my own method to update description//
  updateDescription(id, newValue){
    
    let indexToUpdate = this.actions.findIndex((action) => action.id == id);
   // console.log(`gasto: :${this.actions[indexToUpdate].description} - ${this.actions[indexToUpdate].amount}`)
    this.actions[indexToUpdate].description=newValue || this.actions[indexToUpdate].description;//If the variable 'new Value' is empty, I will automatically leave the original value;
  }

  calcBalance() {
    this.balance = this.actions.reduce(
      (total, action) => total + action.amount,
      0
    );
  }
  getActions(){
    return this.actions;
  }


  listas(){
      let val = localStorage.getItem("actions");
      console.log(`INSIDE LISTAS: ${val.length}-  value: ${val} ` );
      if(val.length>0 && val!=null){
        val=JSON.parse(val);

      for(let ob1 in val){
        alert(val[ob1].description);
      }

      }
      
  }
}
