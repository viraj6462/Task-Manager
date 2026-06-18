var body = document.querySelector("body")
var theme = document.querySelector("#themebtn") 
var add = document.querySelector("#addbtn")
var inp1 = document.querySelector("input")
var selectvalue = document.querySelector("#category")
var taskdiv = document.querySelector(".taskcontainer")
var com = document.querySelector(".completetask")
var pend = document.querySelector(".pendingtask")


var taskArr = [];


function ui(){
    taskdiv.innerHTML = "";
    taskArr.forEach(function(elem, index){
            taskdiv.innerHTML += `
            <div class="taskcard ">
                    <h3>Name:- ${elem.name}</h3>
                    <p>Category:- ${elem.category}</p>
                    <p>Status:- ${elem.status} </p>

                    <div class="buttons">
                        <button onclick="updatecard(${index})" class="edit">Edit</button>
                        <button onclick= compltetask(${index}) class="complete">Complete</button>
                        <button onclick=deletecard(${index}) class="delete">Delete</button>
                    </div>
            </div>`
    })

    update();

}

theme.addEventListener("click", function(){

    theme.classList.toggle("dark");
    if(theme.classList.contains("dark")){
        theme.textContent = "☀️ Light Mode";
        body.style.backgroundColor = "white"
    }else{
        theme.textContent = "🌙 Dark Mode";
        body.style.backgroundColor = "black"
    }
})

add.addEventListener("click",function(){
    var task = inp1.value
    var type = selectvalue.value
    var status;
    
    if(task.trim() === ""){
        alert("Please Enter the Task")
        return;
    }

    var obj = {
        name: task,
        category: type,
        status: "pending",

    }

    taskArr.push(obj);
    ui();

    // inp1.value = "";

})
function deletecard(index){
    taskArr.splice(index, 1)
    ui();
}

function updatecard(index){

    var newTask = prompt("Enter New Task Name");

    if(newTask && newTask.trim() !== ""){
        taskArr[index].name = newTask;
        ui();
    }

    if( taskArr[index].status = "completed"){
        taskArr[index].status = "pending"
        ui();
    }
}

function compltetask(index){

    if( taskArr[index].status = "pending"){
        taskArr[index].status = "completed"
        ui();
    }

    var com = document.querySelectorAll(".taskcard")
    com[index].classList.add("completed");
}

function update(){
    var complete = 0
    var pending = 0

    taskArr.forEach(function(elem){
        if(elem.status === "completed"){
            complete++
        }else{
            pending++
        }
    })

    com.textContent = complete
    pend.textContent = pending

}