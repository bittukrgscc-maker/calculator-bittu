let input=document.getElementById('inputBox');
let buttons=document.querySelectorAll
('button');

let string="";
let arr= Array.from(buttons);
arr.forEach(button =>{
    button.addEventListener('click',(e) =>{
        let val=e.target.innerHTML.trim();
        if(val== '='){
            string=  eval(string);
            input.value=string;
        }
        else if(val=='AC'){
            string="";
            input.value=string;
        }else if(val=='DEL'){
            string=string.substring(0,string.length-1);
            input.value=string;
        }
        else{
        string += val;
        input.value=string;
        }
    })
})
