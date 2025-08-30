import Action from "./classes/Action.js";
import ActionsManager from "./classes/ActionsManager.js";

let manager = new ActionsManager();
let action_fields=["type","description"];
let validar =0;

// manager.addAction(new Action("income", "salary", 40000));
// manager.addAction(new Action("income", "babysitter", 700));
// manager.addAction(new Action("expense", "ikea", 5000));

// console.log(manager.actions);
// console.log(manager.balance);
localStorage.setItem("actions","2");// create actions to update, delete or add new actions objects
sessionStorage.setItem("actions","");// session


function showActionsInTable() {
  // var listas=JSON.parse(localStorage.getItem("actions"));
  document.querySelector(".alert").innerHTML ="";
  document.getElementById("actions").innerHTML = "";
  // console.log(`LOCAL ${(localStorage.getItem("actions")+"").length==0}- TYPO: ${typeof(localStorage.getItem("actions"))}`);
  if(validar>0){
    console.log(`LOCAL GET: ${typeof(JSON.parse(localStorage.getItem("actions"))) }`);
    for (let action of JSON.parse(localStorage.getItem("actions"))) {//manager.actions)
    console.log(`INSIDE :::: ${action.description}`);
    document.getElementById("actions").innerHTML += `<tr class=${
      action.type === "income" ? "text-success" : "text-danger"
    }>
                <td>${action.description}</td>
                <td>${action.amount}</td>
                <td onclick="updateAmount(${
                  action.id
                })"><i class="fa-solid fa-pen-to-square"></i></td>
                <td onclick="deleteAction(${
                  action.id
                })"><i class="fa-solid fa-trash"></i></td>
              </tr>`;
  }
  document.querySelector(".alert").innerHTML = `Balance: ${manager.balance}`;

  }else{
    console.log(`LOCAL GET: ${typeof(localStorage.getItem("actions")) }`);
  }
  // console.log(`LOCAL GET: ${typeof(JSON.parse(localStorage.getItem("actions"))) }`);
  
}

window.addNewAction = () => {
  // get data from select & inputs
  let type = document.getElementById("type").value;
  let description = document.getElementById("description").value;
  let amount = document.getElementById("amount").value;
  // add action to actions array
  manager.addAction(new Action(type, description, amount));
  // show current actions in table
  
  //UPDATE LOCAL STORE
  localStorage.setItem("actions",JSON.stringify(manager.getActions()));
  // sessionStorage.setItem("actions",JSON.stringify(manager.getActions()));
  console.log(` ACTIONS--:${manager.getActions()[0]}`);
  validar=1;//own code
  showActionsInTable();
  
  
  // clear inputs
  document.getElementById("description").value = "";
  document.getElementById("amount").value = "";
};

window.updateAmount = (actionId) => {
  let newAmount = prompt("Enter new amount please: ");
  let newDescription = prompt("Enter new description: ");//my own code
  if (newAmount == null || newAmount == "") alert("Sorry wrong input");
  else {
    manager.updateAction(actionId, +newAmount);
    manager.updateDescription(actionId,newDescription);//my own code to update the description
    localStorage.setItem("actions",JSON.stringify(manager.getActions()));//my own code


    showActionsInTable();
  }
};



window.deleteAction = (actionId) => {
  if (confirm("Are you sure?")) {
    manager.deleteAction(actionId);
    localStorage.setItem("actions",JSON.stringify(manager.getActions())); //update
    showActionsInTable();
  }
};

window.listas=()=>{
  manager.listas();
};

showActionsInTable();

