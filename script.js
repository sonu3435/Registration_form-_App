const form = document.querySelector('.main');
const submitBtn = document.getElementById('submit-btn');
const userDetails = document.querySelector('.userList')
let input = document.querySelectorAll('input');
const clearAllBtn = document.getElementById('reset');

console.log(input)


// adding event listener to the form
form.addEventListener('submit', (event) => {
    event.preventDefault();

    if(validate()){
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    let userData = JSON.parse(localStorage.getItem("userDetails")) ?? [];
    userData.push(data);
    localStorage.setItem('userDetails', JSON.stringify(userData));
    displayData();

    // clear the form inputs after submission
    clearInputFields();
    }
})


// displaying user data from localStorage
let displayData = () => {
    const userData = JSON.parse(localStorage.getItem("userDetails")) ?? [];
    let finalData = '';

    userData.forEach((user, index) => {
        ({ name, email, phone } = user);
        finalData += `
           <div class="userDetails" onclick = "deleteUser(${index})">
            <span class="delete">&#10060;</span>
            <h3 class="userName">Name : ${name}</h3>
            <p class="userEmail">Email : ${email}</p>
            <p class="userPhone">Phone : ${phone}</p>
        </div>`
    })
    userDetails.innerHTML = finalData;
}

// deleting a user from localStorage
// and updating the display
// by calling displayData function
let deleteUser = (index) => {
    let userData = JSON.parse(localStorage.getItem('userDetails'));
    userData.splice(index, 1);
    localStorage.setItem('userDetails', JSON.stringify(userData))
    displayData();
}

// clearing all user data from localStorage
clearAllBtn.addEventListener('click', () => {
    localStorage.removeItem('userDetails');
    displayData();
    clearInputFields();
})


// clearing input fields after submission
let clearInputFields = () => {
    input.forEach((input) => {
        if (input.type !== 'submit' && input.type !== 'button') {
            input.value = '';
        }
    })
}

let validate = () => {
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    ({email, phone} = data);
    const userData = JSON.parse(localStorage.getItem('userDetails')) ?? [];
    const emailExists = userData.some(user => user.email === email);
    const phoneExists = userData.some(user => user.phone === phone);

    // checking if both email and phone already exists
    if (emailExists && phoneExists) {
        alert("Email and Phone number already exists");
        clearInputFields();
        return false;
    }

    // checking if email already exists
    if (emailExists){
        alert('Email already exists');
        clearInputFields();
        return false;
    }

    // cheking if phone number already exists
    if (phoneExists){
        alert('Phone number already exists');
        clearInputFields();
        return false;
    }

    return true;
}

displayData();