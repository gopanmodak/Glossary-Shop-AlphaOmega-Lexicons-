
const loginBtn=document.getElementById('submit');


loginBtn.addEventListener('click', (event)=>{
    event.preventDefault();
    const userName=document.getElementById('userName').value;
    const password=document.getElementById('password').value;
     if(userName==="gopan" && password==="1234"){
        alert('LogIn Successfully')
        window.location.href='./home.html'
     }
     else{
        alert('Login Failed')
     }

})


