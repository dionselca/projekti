const searchInput = document.getElementById("searchInput");

if(searchInput){

searchInput.addEventListener("keyup", function(){

const searchValue = searchInput.value.toLowerCase();

const properties = document.querySelectorAll(".estate-card");

properties.forEach(function(property){

const city = property
.querySelector(".city")
.textContent
.toLowerCase();

if(city.includes(searchValue)){
property.style.display = "block";
}
else{
property.style.display = "none";
}

});

});

}

const cards = document.querySelectorAll(".estate-card");

cards.forEach(function(card){

card.addEventListener("mouseenter", function(){

card.style.transition = "0.3s";

});

});

window.addEventListener("scroll", function(){

const navbar = document.querySelector(".navbar");

if(window.scrollY > 50){

navbar.style.boxShadow =
"0 6px 20px rgba(0,0,0,0.25)";

}
else{

navbar.style.boxShadow =
"0 4px 15px rgba(0,0,0,0.2)";

}

});

// MODAL FUNCTIONALITY
const modal = document.getElementById("propertyModal");
const closeBtn = document.querySelector(".close-btn");
const showMoreBtns = document.querySelectorAll(".show-more-btn");

showMoreBtns.forEach(function(btn){
    btn.addEventListener("click", function(event){
        event.preventDefault();
        const card = btn.closest(".estate-card");
        const propertyName = card.getAttribute("data-property");
        const city = card.getAttribute("data-city");
        const price = card.getAttribute("data-price");
        const description = card.getAttribute("data-description");
        const image = card.querySelector("img").src;
        
        document.getElementById("modalTitle").textContent = propertyName;
        document.getElementById("modalCity").textContent = "Location: " + city;
        document.getElementById("modalPrice").textContent = price;
        document.getElementById("modalDescription").textContent = description;
        document.getElementById("modalImage").src = image;
        
        modal.style.display = "block";
        document.body.style.overflow = "hidden";
    });
});

closeBtn.addEventListener("click", function(){
    modal.style.display = "none";
    document.body.style.overflow = "auto";
});

window.addEventListener("click", function(event){
    if(event.target === modal){
        modal.style.display = "none";
        document.body.style.overflow = "auto";
    }
});

const contactBtn = document.querySelector(".contact-btn");
if(contactBtn){
    contactBtn.addEventListener("click", function(){
        window.location.href = "contactus.html";
    });
}