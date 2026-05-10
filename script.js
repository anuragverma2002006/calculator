const input = document.getElementById("inputbox")
const buttons = document.querySelectorAll("button")


let string ="";

Array.from(buttons).forEach((button)=>{
  button.addEventListener("click" ,(e)=>{
    if(e.target.innerText == "="){
      try{
        string = eval(string);
        input.value = string
      }catch(error){
        input.value = "Error"
        string = "";
        console.log("Invalid Expression:", error)
      }
    }else if(e.target.innerText == "Ac"){
       string = ""
       input.value = string;

    }else if(e.target.innerText == "DEL"){
      string = string.slice(0,-1);
      input.value = string
    }
    else{
      string = string + e.target.innerText ;
      input.value = string
    }
  })
})


