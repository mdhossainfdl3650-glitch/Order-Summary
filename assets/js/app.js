const EnhanceBtn = document.querySelector('.counter .Enhance');
const counterInput = document.querySelector('.counter input');
const diminishBtn = document.querySelector('.counter .Diminish');



function EnhanceNumber() {
    counterInput.value = Number(counterInput.value) + 1;
}


function diminishNumber() {
    if (counterInput.value > 1) {
        counterInput.value = Number(counterInput.value) - 1;
    }
}

EnhanceBtn.addEventListener('click', EnhanceNumber);
diminishBtn.addEventListener('click', diminishNumber);
counterInput.addEventListener('keyup')
