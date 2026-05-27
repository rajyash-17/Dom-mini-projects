const formatSelect=document.getElementById('format');
const toneSelect=document.getElementById('tone');
const button=document.getElementById('generateBtn');

function randomRGB(tone){
    let min=0;
    let max=255;

    if(tone==="light"){
        min=150;
        max=255;
    }

    if(tone==="dark"){
        min=0;
        dark=125;
    }

    const r=Math.floor(Math.random()*(max-min)+min);
    const g=Math.floor(Math.random()*(max-min)+min);
    const b=Math.floor(Math.random()*(max-min)+min);

    return {r,g,b};


}

function rgbTOhex(r,g,b){

    return '#'+[r,g,b].map((x)=>x.toString(16).padStart(2,"0")).join("");

}



function generatePalette(){
    if(formatSelect.value === "hex"){
        // todo: rgb to hex
        
    }
    else{
        // todo:rgb
    }

}

button.addEventListener('click',generatePalette)