let input = document.querySelector("input")
let ul = document.querySelector("ul")
let h1 = document.querySelector("h1")
let btn = document.querySelector("button")

btn.addEventListener("click", function() {
let items = document.createElement("li");
items.innerText = input.value;
ul.append(items);

let deletebtn = document.createElement("button");
deletebtn.innerText="delete";
items.append(deletebtn);
deletebtn.classList.add("btn")
deletebtn.addEventListener("click",function() {
       items.remove()
    
})

 input.value = "";
    
})

    
 