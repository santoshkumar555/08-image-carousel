let slides = document.querySelectorAll(".slide");                          
let slidesContainer = document.getElementById("slides");                   
let prevButton = document.getElementById("prevBtn");                       
let nextButton = document.getElementById("nextBtn");                       
let currentSlide = 0;                                                      

function showSlide(slideNumber) {                                            
    if (slideNumber < 0) {                                                     
        currentSlide = slides.length - 1;                                     
    } else if (slideNumber >= slides.length) {
        currentSlide = 0;                                                      
    } else {
        currentSlide = slideNumber;                                            
    }
    let moveX = currentSlide * -100;                                           
    slidesContainer.style.transform = "translateX(" + moveX + "%)";             
}

function goNext() {                                                             
    showSlide(currentSlide + 1);
}

function goPrev() {                                                             
    showSlide(currentSlide - 1);
}

nextButton.addEventListener("click", goNext);                                   
prevButton.addEventListener("click", goPrev);                                  
