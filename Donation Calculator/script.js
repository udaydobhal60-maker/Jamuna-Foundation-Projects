const display = document.getElementById('display');
const result = document.getElementById('result');
const keys = document.querySelectorAll('.key');

let donationAmount = "";


keys.forEach(key => {
    key.addEventListener('click', () => {
        handleInput(key.dataset.key);
    });
});


document.addEventListener('keydown', (e) => {
    const key = e.key;

    if(key >= '0' && key <= '9') {
        handleInput(key);
    } else if(key === 'Enter') {
        handleInput('Donate');
    } else if(key === 'Backspace') {
        handleInput('C');
    }
});


function handleInput(value) {
    if(value === "C") {
        donationAmount = "";
        display.value = "";
        result.innerHTML = "";
    } else if(value === "Donate") {
        if(donationAmount === "" || Number(donationAmount) <= 0) {
            result.innerHTML = "Please enter a valid donation amount.";
            return;
        }

        const amount = Number(donationAmount);
        const treesPlanted = Math.floor(amount / 5); 
        const mealsProvided = Math.floor(amount / 2); 

        result.innerHTML = `
            <p>Thank you for donating $${amount}!</p>
            <p>Impact:</p>
            <ul>
                <li>🌳 Trees Planted: ${treesPlanted}</li>
                <li>🍽️ Meals Provided: ${mealsProvided}</li>
            </ul>
        `;

        donationAmount = "";
        display.value = "";
    } else {
        donationAmount += value;
        display.value = donationAmount;
    }
}
