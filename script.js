var items=document.getElementById("items")
var input=document.getElementById("input")
var popup=document.getElementById("popup")
var checkbx=document.getElementById("check")

function saveTasks(){
    localStorage.setItem("tasks",items.innerHTML)
}

function loadTasks(){
    items.innerHTML=localStorage.getItem("tasks")||""
}
loadTasks()
items.addEventListener("change",function(event){
    if(event.target.classList.contains("check")){
        if(event.target.checked){
            event.target.setAttribute("checked","true")
        }
        else{
            event.target.removeAttribute("checked")
        }
        event.target.parentElement.classList.toggle("completed")
        saveTasks()
    }
    
})

function add(){
    if(input.value===""){
        popup.style.display="none";
    }
    else{
        li=document.createElement("li")
        li.innerHTML=`<div class="left"><input type="checkbox" class="check">
                        <span>${input.value}</span></div> 
                         <button class="delete" onclick="del(event)">x</button>`
        items.append(li)
        popup.style.display="none";
        input.value=""
        saveTasks()
    }

}
function addbt(){
    popup.style.display="block";
}
function cancel(){
    popup.style.display="none";
}
function del(event){
    event.target.parentElement.remove()
    saveTasks()
}
