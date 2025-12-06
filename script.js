function button_click(clickedButton)
{
  document.querySelectorAll(".option-button").forEach(btn=>
  {
    btn.style.backgroundColor="";
    btn.style.color="";
  });

  clickedButton.style.backgroundColor="rgb(255,206,189)";
  clickedButton.style.color="orangered";

  currentFilter = clickedButton.innerText;   
  rendertodoList();                          
}


let todoList = JSON.parse(localStorage.getItem('todoList')) || [];

todoList = todoList.map(item => {
  if (typeof item === "string") {
    return { text: item, completed: false };
  }
  return item;
});

let currentFilter = "All"; 

rendertodoList();


function rendertodoList()
{
  let filtered = [];


  if (currentFilter === "All") {
   
    filtered = [
      ...todoList.filter(t => !t.completed),
      ...todoList.filter(t => t.completed)
    ];
  } else if (currentFilter === "Active") {
    filtered = todoList.filter(t => !t.completed);
  } else if (currentFilter === "Completed") {
    filtered = todoList.filter(t => t.completed);
  }

  let toDoListHTML ='';
  for(let i=0; i<filtered.length; i++){
    const toDo = filtered[i];
    const originalIndex = todoList.indexOf(toDo);

    const html=`
      <div class="list" onclick="toggleComplete(${originalIndex})">  
        <p style="text-decoration:${toDo.completed ? 'line-through' : 'none'};
                  color:${toDo.completed ? 'gray' : 'black'};">
          ${toDo.text}
        </p>
        <hr>
      </div>`;
    toDoListHTML += html;
  }

  document.querySelector('.to-do-list').innerHTML = toDoListHTML;
}


function toggleComplete(index) {
  todoList[index].completed = !todoList[index].completed;
  localStorage.setItem('todoList', JSON.stringify(todoList));
  rendertodoList();
}


function addToDo()
{
  const inputElement = document.querySelector('.enter-list');
  const name = inputElement.value;
  if (name.trim() === "") return;


  todoList.push({ text: name, completed: false });

  rendertodoList();
  localStorage.setItem('todoList', JSON.stringify(todoList));
  inputElement.value="";
}
