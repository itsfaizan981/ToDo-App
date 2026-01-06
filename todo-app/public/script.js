const API_URL = "http://localhost:3000/todos";
async function fetchTasks(){
    const res = await fetch(API_URL);
    const tasks =await res.json();
    const list = document.getElementById("taskList");
    list.innerHTML = "";
    tasks.forEach(task => {
        const li = document.createElement("li");
        li.innerHTML = `
        <span>${task.text}</span>
    <div>
        <button onclick="editTask(${task.id})">Edit</button>
        <button onclick="deleteTask(${task.id})">Delete</button>
    </div>
    `;
    list.appendChild(li);
    });
}
async function addTask(){
    const input = document.getElementById("taskInput");
    if (!input.value)return;
    await fetch(API_URL,{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify({text:input.value})
    });
    input.value="";
    fetchTasks();
}
async function editTask(id, oldText){
      const newText = prompt("Edit task", oldText);
      if (!newText)return;
      await fetch(`${API_URL}/${id}`, {
          method: "PUT",
          headers: {
              "Content-Type": "application/json"
          },
          body: JSON.stringify({ text: newText })
      });
      fetchTasks();
    }
async function deleteTask(id){
    await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
    });
    fetchTasks();
}
fetchTasks();
