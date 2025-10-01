const display = document.querySelector("input");
const buttons = document.querySelectorAll("button");

value = display.value;

let exp = "";
console.log(display.value)

function updateDisplay() {
  display.value = exp ;
};

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    //AC button listner;
    if(button.value == "AC"){
      exp = "0"; 
      updateDisplay()
    }
    //check button;
    else if(button.value == "⫷"){
     if(exp.length > 1) {exp = exp.slice(0, -1);
       updateDisplay();}
       else{
        exp ="0"
        updateDisplay()
       }
    }
    //cancel button;
    else if(button.value == "C"){

   let lastIndex = Math.max(  
      exp.lastIndexOf("+"),
      exp.lastIndexOf("-"),
      exp.lastIndexOf("*"),
      exp.lastIndexOf("/"),
    );
    if (lastIndex !== -1){
      exp = exp.slice(0 , lastIndex + 1) 
    }
    updateDisplay()
    }
    //  = button;
    else if (button.value == "="){
      exp = eval(exp);
       updateDisplay();
    }
    // %button;
    else if (button.value == "%"){
      exp = exp/100;
       updateDisplay();
    }
    // other button
    else{
      exp = exp + button.value;
      updateDisplay();
    }
  });
});

