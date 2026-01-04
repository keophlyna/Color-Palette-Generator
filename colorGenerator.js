const generateBtn = document.getElementById('generate-btn');
const paletteContainer = document.querySelector('.palette-container');

// add click event with generatepalette function
generateBtn.addEventListener("click", generatePalette);
function showCopySucess(element) { 
    element.classList.remove('far', 'fa-copy');
    element.classList.add('fas', 'fa-check');

    element.style.color = "#48bb78";

    setTimeout(() => {
        element.classList.remove('fas', 'fa-check');
        element.classList.add('far', 'fa-copy');
    }, 1500);
}
// insdie the generatepalette function, create an empty Array, loops into the generateRandomcolors 5times, then push into the Array. 
function generatePalette() { 
    const colors = [] ; 
    for ( let i = 0; i < 5; i ++) { 
        colors.push(generateRandomColors());
    }
    console.log(colors);
    updatePalette(colors);
}
function generateRandomColors() { 
    const hexDigits = "0123456789ABCDEF";
    let hexValue = "#";
    for ( let i = 0; i<6; i++ ) { 
     hexValue += hexDigits[Math.floor(Math.random() * 16)];
    }
    return hexValue;
}
function updatePalette(colors) { 
    const colorBoxes = document.querySelectorAll('.color-box');

    colorBoxes.forEach((box, index) => { 
        const color = colors[index]; //#f45wt4
        const colorDiv = box.querySelector('.color');
        const hexnumbers = box.querySelector('.hex-value');

        colorDiv.style.backgroundColor = color;
        hexnumbers.textContent = color; 
    });
}
// kdmahthai
paletteContainer.addEventListener("click", function (e) { 
    if (e.target.classList.contains('copy-btn')) { 
        const hexValuee = e.target.previousElementSibling.textContent; 
        
        navigator.clipboard.writeText(hexValuee).then(() => showCopySucess(e.target))
        .catch((err) => {console.log(err)});
    } else if (e.target.classList.contains('color')) { 
        const hexValuee = e.target.nextElementSibling.querySelector(".hex-value").textContent;
        navigator.clipboard.writeText(hexValuee).then(() => showCopySucess(e.target.nextElementSibling.querySelector('.copy-btn')))
        .catch((err) => console.log(err));
    }
})
//navigate.clipboard.writeText(hexvalue);