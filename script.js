const typedEl = document.getElementById("typed-text");
const roles = ["Do it tired ","Do it Scared ","Just do it. "]

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;

function type() {
    if(!typedEl) return;
    const currentRole = roles[roleIndex];
    if(isDeleting) {
        typedEl.textContent = currentRole.substring(0, charIndex);
        charIndex--;
    }else{
        typedEl.textContent = currentRole.substring(0, charIndex);
        charIndex++;
    }

    let speed = isDeleting ? 20:40;
    if(!isDeleting && charIndex === currentRole.length){
        speed = 1800;
        isDeleting = true;
    }else if(isDeleting && charIndex === 0){
        isDeleting = false;
        roleIndex = (roleIndex+1)%roles.length;
        speed = 400;
    }
    setTimeout(type, speed);
}

type();

function addTask(){
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if(taskText === "") return;

  const li = document.createElement("li");
  li.textContent = taskText;

  const removeBtn = document.createElement("button");
  removeBtn.textContent = "X";
  removeBtn.classList.add("remove-btn");

  removeBtn.onclick = function(){
    li.remove();
  };

  li.appendChild(removeBtn);

  document.getElementById("taskList").appendChild(li);

  input.value = "";
}

document
  .getElementById("taskInput")
  .addEventListener("keypress", function(e){
    if(e.key === "Enter"){
      addTask();
    }
});

function updateTime(){
  const now = new Date();

  const time = now.toLocaleTimeString([],{
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  document.getElementById("timeDisplay").textContent = time;
}

setInterval(updateTime,1000);
updateTime();