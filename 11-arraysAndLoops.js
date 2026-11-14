let list = []
let notFound = document.querySelector('#itemNotFound');
const addButton = document.querySelector('#addItemButton');
const removeButton = document.querySelector('#removeItemButton');

document.body.addEventListener('keydown', (event) => {console.log(`${event.key} was pressed!`);});

foo = () => {
  console.log("addItemButton clicked");
}
GetAndAdd = () => {
  const item = document.querySelector('#listItem').value;
  const name = document.querySelector('#entryName').value;
  AddElement(item, name);
}
GetAndRemove = () => {
  const item = document.querySelector('#listItem').value;
  const name = document.querySelector('#entryName').value;
  RemoveElement(item, name);
}
addButton.addEventListener('click', foo);
addButton.addEventListener('click', GetAndAdd);
removeButton.addEventListener('click', GetAndRemove);


function AddElement(name, item){
  let object = {name, item};
  notFound.innerText = "";
  if (object.item != "" && object.name != ""){
    list.push(object);
    console.log(typeof name, typeof list[0]?.name);
    updateArray();
    console.log(object);
  }
}

function RemoveElement(name, item){
  const object = {name, item}
  const index = list.findIndex(currObject =>( (currObject.item === item) 
    && (currObject.name === name) ));
  if (index != -1){
    console.log(object);
    list.splice(index, 1);
    notFound.innerText = "";
    updateArray();
  }
  else{
    notFound.innerText = "Item not found!";
  }
}

function updateArray(){
  //Get the div that displays the array content
  let arrayContent = document.querySelector('.arrayList');

  //Get the string that will hold the div's content
  let theString = "";

  //Iterate through the list
  list.forEach(function(value){
    //For each value in the list, prepare a row with a delete button
    const message = `
      <div>${value.name}</div>
      <div>${value.item}</div>
      <button class = 'deleteButton'>Remove</button>
    `
    //Add a row to the string holding the div's content
    theString += message;
  });
   
  //The div will now hold all the rows
  arrayContent.innerHTML = theString;

  //Get all the delete buttons
  let deleteButtons = document.querySelectorAll('.deleteButton');

  //For each delete button at a given index
  deleteButtons.forEach( (button, index) => {
    //If we click the delete button
    button.addEventListener('click', () =>
      {
        //Remove the row and update array
        list.splice(index, 1);
        updateArray();
      })
    });
}

