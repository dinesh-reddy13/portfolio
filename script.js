const myHeader = document.querySelector("header");
const myHeaderHeight = myHeader.offsetHeight;
document.documentElement.style.scrollPaddingTop = `${myHeaderHeight}px`;

const menuToggler = () => {
    let isOpen = document.querySelector(".nav-container").classList.toggle("show-menu");
    document.getElementById("menu-toggler-btn").innerHTML = (isOpen) ? "close" : "menu";
}

const links = document.querySelectorAll(".menu a");

links.forEach(link => {
    link.addEventListener("click", () => {
        menuToggler();
    });
})


const slides = document.querySelectorAll(".slide");
slides.forEach (
    (slide, index) => {
        slide.style.left = `${index * 100}%`;
    }
);

let counter = 0;

const slideImage = () => {
    if(counter >= slides.length) counter = 0;
    if(counter < 0) counter = slides.length - 1;
    slides.forEach(
        (slide) => {
           slide.style.transform = `translateX(-${counter * 100}%)`;
        }       
    );
}

const next = () => {
    clearInterval(interval);
    counter++;
    slideImage();
    interval = setInterval(next, 3000)
}
const prev = () => {
    clearInterval(interval);
    counter--;
    console.log(counter);
    slideImage();
    interval = setInterval(next, 3000);
}

interval = setInterval(next, 3000);

const downloadPdf = () => {
    const link = document.createElement("a");
    link.href = "./assets/my-resume.pdf";
    link.download = "dineshreddy-resume.pdf";
    link.click();
}


