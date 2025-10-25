let displays = document.getElementById('displays')
let buttons = document.querySelectorAll('button');
let string = "";
let array = Array.from(buttons);
array.forEach(button => {
    button.addEventListener('click', (num) => {
        if(num.target.innerHTML == '='){
            string = eval(string); //eval = evaluate សម្រាប់អោយតម្លៃ ឫវៃតម្លៃ
            displays.value = string;
        }
        else if(num.target.innerHTML == 'C'){
            string = "";
            displays.value = string;
        }
        else if(num.target.innerHTML == 'DEL'){
            string = string.substring(0, string.length-1);
            displays.value = string;
        }
        else{
            string += num.target.innerHTML;
            displays.value = string;
        }
    })
}) 




