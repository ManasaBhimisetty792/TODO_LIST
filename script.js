// Live Clock

setInterval(()=>{
    document.getElementById("clock").innerText=new Date().toLocaleTimeString();
},1000)


// Online / Offline Status

function updateStatus(){
    document.getElementById("status").innerText=navigator.onLine?"🟢Online":"❌Offline"
}
updateStatus();

// LocalStorage

function getTasks(){
    return JSON.parse(localStorage.getItem("tasks"))|| [];
}


function saveTasks(tasks){
    localStorage.setItem("tasks",JSON.stringify(tasks))
}

// DOM

function renderTasks(){
    const list=document.getElementById("list");
    list.innerHTML=""

    const tasks=getTasks()

    tasks.forEach((task,index)=>{
        const li= document.createElement("li")

        li.innerHTML=
        `
        <div class="task-info">
        <strong>${task.text}</strong><br> <small>Added at ${task.time}</small>
        </div>
        <div class="actions">
        <button class="edit" onclick="editTask(${index})">
        Edit
        </button>
         <button onclick="deleteTask(${index})">
        X
        </button>
        </div>
        `
        list.appendChild(li)
    })
}

function addTask(){
    const input=document.getElementById("taskInput")
    const value=input.value.trim();

    if(value==="") return alert("Enter Task");

    const tasks=getTasks();
    const currentTime=new Date().toLocaleTimeString();

    tasks.push({
        text:value,
        time:currentTime
    })

    saveTasks(tasks)
    renderTasks()

    input.value="";
}

function deleteTask(index){
    const tasks=getTasks();
    tasks.splice(index,1);

    saveTasks(tasks);
    renderTasks();
}

function editTask(index){
    const tasks=getTasks();

    const newTask=prompt("Edit Task:",tasks[index].text);

    if(newTask && newTask.trim()!==""){
        tasks[index].text=newTask;
        saveTasks(tasks);
        renderTasks();
    }
}

function clearTasks(){
    if(confirm("Clear all Tasks?")){
        localStorage.removeItem("tasks");
        renderTasks();
    }
}

renderTasks();