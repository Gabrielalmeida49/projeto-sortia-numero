const convertButton = document.querySelector('.convert-button')

const chosenNumber = document.querySelector('.chosen-number')

function drawnumber(){ 
const inputMin = Math.ceil(  document.querySelector('.input-min').value)
const inputMax = Math.floor(  document.querySelector('.input-max').value)

if (inputMin < inputMax ){ 

const result = Math.floor(Math.random() * (inputMax - inputMin +1)) + inputMin;
chosenNumber.innerHTML = result 

}else chosenNumber.innerHTML = 'primeiro número sempre maior que o segundo '

}


convertButton.addEventListener('click', drawnumber )

