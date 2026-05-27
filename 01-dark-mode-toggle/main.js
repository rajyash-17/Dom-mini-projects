const btn=document.getElementById("toggleButton");

btn.addEventListener("click",()=>{
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        btn.innerText="Change to Light mode"
    }
    else if(!document.body.classList.contains("dark")){
        btn.innerText="Change to dark mode"
    }
})