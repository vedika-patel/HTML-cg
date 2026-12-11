// q-1
const button=document.getElementById("btn");
const p=document.getElementById("prg");

button.addEventListener("click",function(){
    p.innerHTML="hello word!"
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
        // ASSIGNMENT 3
        let box = document.getElementById("box");
        let btn3 = document.getElementById("btn3");
        let flag = true;
        btn3.addEventListener("click", function() {
            if(flag) {
                box.innerHTML = "The text has changed!";
                box.style.backgroundColor = "lightgreen";
                flag = false;
            }
            else {
                box.innerHTML = "This is the first text.";
                box.style.backgroundColor = "lightblue";
                flag = true;
            }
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
let box1=document.getElementById("box1");
document.addEventListener("keydown",function(event){
    if(event.code === "Space"){
      box1.style.backgroundColor="pink";
    }
})
//Q-7
let number = document.getElementById("number");
        let value = 0;
        function updateCounter() {
            number.innerHTML = value;

            if(value > 0) {
                number.style.color = "green";
            }
            else if(value < 0) {
                number.style.color = "red";
            }
            else {
                number.style.color = "black";
            }

        }
        document.getElementById("increase").addEventListener("click", function() {
            value++;
            updateCounter();
        });

        document.getElementById("decrease").addEventListener("click", function() {
            value--;
            updateCounter();
        });

        document.getElementById("reset").addEventListener("click", function() {
            value = 0;
            updateCounter();
        });
        //Q-8
        let modeBtn = document.getElementById("modeBtn");
        let dark = false;
        modeBtn.addEventListener("click", function() {
            if(dark == false) {
                document.body.style.backgroundColor = "black";
                document.body.style.color = "white";
                modeBtn.innerHTML = "Light Mode";
                dark = true;
            }
            else {
                document.body.style.backgroundColor = "white";
                document.body.style.color = "black";
                modeBtn.innerHTML = "Dark Mode";
                dark = false;
            }
        });

