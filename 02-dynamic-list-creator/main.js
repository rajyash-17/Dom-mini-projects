const input=document.getElementById("itemInput");
const addBtn=document.getElementById("addBtn");
const list=document.getElementById("list");

addBtn.addEventListener('click',()=>{
    if(input.value==="") {
        alert("Mat kar lala")
        return;
    }
    
    const li=document.createElement("li");
    const delBtn = document.createElement("button");
    delBtn.textContent="Delete";
    delBtn.classList.add("delete");

    li.textContent = input.value;

    delBtn.addEventListener('click',()=>{
        li.remove();
    })
    li.appendChild(delBtn)
    list.appendChild(li);

    li.addEventListener('dblclick',()=>{
        const oldText=li.firstChild.textContent;

        let editInput=document.createElement('input');

        editInput.type="text";

        editInput.value=oldText;

        li.firstChild.textContent="";

        li.prepend(editInput);

        editInput.focus();

        editInput.addEventListener("blur",()=>{

            li.firstChild.remove();

            li.prepend(document.createTextNode(editInput.value));
        });


    })

    input.value=""


})
