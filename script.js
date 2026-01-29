const addDiv = document.getElementById("add");
const container = document.getElementById("container");

addDiv.addEventListener("click",(e)=> {
    const newDiv = document.createElement("div");
    newDiv.classList.add("child");
    addDiv.before(newDiv);
})