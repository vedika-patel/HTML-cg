// q-1
const button=document.getElementById("btn");

button.addEventListener("click",function(){
    btn.innerHTML="hello word!"
})
//Q-2
const btn1=document.getElementById("btn1");
const head=document.getElementById("hed");
btn1.addEventListener("click",function(){
    head.style.color="pink";
    head.style.backgroundColor="blue";
    head.style.fontSize="50px";
});
//Q-3
const box=document.getElementById("box");
const btn2=document.getElementById("btn2");
const prg=document.getElementById("prg");
const prg1=document.getElementById("prg1");
btn2.addEventListener("click",function(){
    box.style.height="300px";
    box.style.width="300px";
    box.style.border="2px solid black";
    box.style.backgroundColor="pink";
    prg.textContent="dsdsgdgnegnewfdsdsbvdskjbkjgkjrg";
    prg1.textContent="hello word this word is very big";
});
//Q-4
        let input = document.getElementById("message");
        let count = document.getElementById("count");
        input.addEventListener("input", function() {
            let length = input.value.length;
            count.innerHTML = "Characters: " + length;
            if (length > 40) {
                count.style.color = "red";
            } 
            else {
                count.style.color = "black";
            }
        });
 //Q-5
  let form = document.querySelector("#myForm");
        let nameInput = document.querySelector("#name");
        let message = document.querySelector("#message");
        form.addEventListener("submit", function(event) {
            event.preventDefault();
            let username = nameInput.value;
            message.innerHTML = "Thank you, " + username + "! Your form submitted successfully.";
            nameInput.value = "";
        });  
//Q-6
