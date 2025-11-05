let search = document.querySelector('.search-form');

document.querySelector('#search-btn').onclick = () =>{
    search.classList.toggle ('active');
    navbar.classList.remove('active');
    shoppingcard.classList.remove('active');
     loginform.classList.remove('active');
};





let shoppingcard = document.querySelector(".Shopping-cart");

document.querySelector('#cart-btn').onclick = () =>{
    shoppingcard.classList.toggle('active');
    search.classList.remove('active');
     navbar.classList.remove('active');
      loginform.classList.remove('active');

    
}


let loginform = document.querySelector(".login-form");

document.querySelector('#login-btn').onclick = () =>{
    loginform.classList.toggle('active');
    search.classList.remove('active');
      shoppingcard.classList.remove('active');
       navbar.classList.remove('active');

}



let navbar = document.querySelector(".navbar");

document.querySelector('#menu-btn').onclick = () =>{
    navbar.classList.toggle('active');
     loginform.classList.remove('active');
    search.classList.remove('active');
      shoppingcard.classList.remove('active');
    
}


window.onscroll= () =>{
    search.classList.remove ('active');
    navbar.classList.remove('active');
    shoppingcard.classList.remove('active');
     loginform.classList.remove('active');
};

var swiper = new Swiper(".Products-slider", {
      loop:true,
      spaceBetween: 20,
      autoplay:{
        delay:7500,
        disableOnInteraction:false,
      },
      breakpoints: {
        640: {
          slidesPerView: 1,
          
        },
        768: {
          slidesPerView: 2,
          
        },
        1024: {
          slidesPerView: 3,
          
        },
      },
    });



    
var swiper = new Swiper(".review-slider", {
      loop:true,
      spaceBetween: 20,
      autoplay:{
        delay:7500,
        disableOnInteraction:false,
      },
      breakpoints: {
        640: {
          slidesPerView: 1,
          
        },
        768: {
          slidesPerView: 2,
          
        },
        1024: {
          slidesPerView: 3,
          
        },
      },
    });



