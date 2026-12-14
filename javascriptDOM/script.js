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
        //Q-9
          let quotes = [
            {
                text: "Believe in yourself.",
                author: "Unknown"
            },
            {
                text: "Never give up.",
                author: "Winston Churchill"
            },
            {
                text: "Dream big and work hard.",
                author: "Unknown"
            },
            {
                text: "Learning never stops.",
                author: "Unknown"
            }
        ];
         let quote = document.getElementById("quote");
        let author = document.getElementById("author");
        document.getElementById("quoteBtn").addEventListener("click", function() {
            let random = Math.floor(Math.random() * quotes.length);
            quote.innerHTML=quotes[random].text;
            author.innerHTML="- "+quotes[random].author;
        });
//Q-10
        let taskInput = document.getElementById("taskInput");
        let addTask = document.getElementById("addTask");
        let taskList = document.getElementById("taskList");

        addTask.addEventListener("click", function() {

            if(taskInput.value.trim() == "") {
                return;
            }

            let li = document.createElement("li");

            li.innerHTML = taskInput.value;

            let deleteBtn = document.createElement("button");

            deleteBtn.innerHTML = "Delete";

            deleteBtn.addEventListener("click", function() {
                li.remove();
            });

            li.appendChild(deleteBtn);

            taskList.appendChild(li);

            taskInput.value = "";

        });
//Q-11
let parg=document.getElementById("parg");
let btn4=document.getElementById("btn4");
btn4.addEventListener("click",function(){
     parg.innerHTML="Hello gys how are you?"
     btn4.textContent= "Button was clicked!"
});
//Q-12
let heading=document.getElementById("heading");
let btn5=document.getElementById("btn5");
btn5.addEventListener("click",function(){
    heading.textContent="New Title"
});
//Q-13
let div=document.getElementById("div");
let btn6=document.getElementById("btn6");
btn6.addEventListener("click",function(){
    div.style.border="2px solid black"
    div.style.color="blue"
    div.style.height="100px";
    div.style.width="100px";
    div.textContent="textin side the div"
});
//Q-14
let prg1=document.getElementById("prg1");
let prg2=document.getElementById("prg2");
let btn7=document.getElementById("btn7");
btn7.addEventListener("click",function(){
    prg1.textContent="Typical structure: Often starts with a topic sentence stating the main idea, followed by supporting details or examples, and sometimes a concluding or transition sentence."
});
//Q-15
const statusMessage = document.getElementById("statusMessage");
const completeBtn = document.getElementById("completeBtn");
    completeBtn.addEventListener("click", () => {
      statusMessage.textContent = "Process completed";
    });
//Q-16
    const head1=document.getElementById("head1");
    const btn8=document.getElementById("btn8");
    btn8.addEventListener("click",function(){
        head1.style.color="purple";
        head1.style.fontSize="28px";
        head1.style.backgroundColor="light yellow";
    });
//Q-17
let div1=document.getElementById("div1");
let btn9=document.getElementById("btn9");
btn9.addEventListener("click",function(){
    div1.style.border="3px  solid  green";
    div1.style.padding="10px";
});
//Q-18
let prg3=document.getElementById("prg3");
let btn10=document.getElementById("btn10");
btn10.addEventListener("click",function(){
    prg3.style.color="dark blue";
    prg3.style.fontSize="50px";
    prg3.style.fontFamily="bold"
});
//Q-19
const card = document.getElementById("card");
    const styleCardBtn = document.getElementById("styleCardBtn");
    styleCardBtn.addEventListener("click",function(){
      card.style.boxShadow = "0 8px 20px rgba(0, 0, 0, 0.18)";
      card.style.backgroundColor = "lightgray";
    });
//Q-20
let btn11=document.getElementById("btn11");
btn11.addEventListener("click",function(){
    document.body.style.backgroundColor="#ffd1dc"
});
//Q-21
let btn12=document.getElementById("btn12");
let div2=document.getElementById("div2");
btn12.addEventListener("click",function(){
    div2.textContent="Locked and Unlocked"
});
//Q-22
const btn = document.getElementById("toggleBtn");
    btn.addEventListener("click", function () {
      if (btn.innerHTML === "Show") {
        btn.innerHTML = "Hide";
        btn.style.backgroundColor = "#dc3545"; // Red
      } else {
        btn.innerHTML = "Show";
        btn.style.backgroundColor = "#28a745"; // Green
      }
    });
//Q-23
let div13=document.getElementById("div13");
let btn14=document.getElementById("btn14");
btn14.addEventListener("click",function(){
    if(btn14.innerHTML==="success"){
        btn14.innerHTML="error"
        div13.textContent="excellent"
        div13.style.backgroundColor="green";
    }else{
        btn14.innerHTML="success"
        div13.textContent="error"
        div13.style.backgroundColor="red";
    }
});   
//Q-24
const ind=document.getElementById("statusIndicator");
let isOnline=true;
ind.addEventListener("click",function(){
    isOnline!=isOnline;
    if (isOnline) {
        ind.textContent = "Online";
        ind.style.backgroundColor = "green";
      } else {
        ind.textContent = "Offline";
        ind.style.backgroundColor = "gray";
      }
});
    
