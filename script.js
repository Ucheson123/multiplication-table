document.getElementById('button').addEventListener('click', function(){
    let num = Number(document.getElementById('input-number').value);
    let resultBox = document.getElementById('result');
    resultBox.innerHTML = "";
    if(num <= 0){
        resultBox.textContent = "Please type in a valid number";
        return
    }

    let forResult = "";

    for(let i = 1; i <= 12; i++){
        if(num > 0){
            let t = num * i;
            forResult += num + " x " + i + " = " + t +"<br>"
        }
    }
    resultBox.innerHTML += forResult;
})