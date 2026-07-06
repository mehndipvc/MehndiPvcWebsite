$(".heroSlider").owlCarousel({
  loop: true,
  margin: 20,
  nav: true,
  dots: false,
  autoplay: true,
  autoplayTimeout: 5000,
  autoplayHoverPause: true,
  items: 1,
  smartSpeed: 1000,
  navText: [
    '<i class="fa-solid fa-angle-left"></i>',
    '<i class="fa-solid fa-angle-right"></i>',
  ],
});


const endDate = new Date("December 31, 2026 23:59:59").getTime();

function updateCountdown() {

    const now = new Date().getTime();
    const distance = endDate - now;

    if(distance < 0){

        document.getElementById("days").innerHTML = "00";
        document.getElementById("hours").innerHTML = "00";
        document.getElementById("minutes").innerHTML = "00";
        document.getElementById("seconds").innerHTML = "00";

        clearInterval(timer);
        return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60))
        / 1000
    );

    document.getElementById("days").innerHTML =
        String(days).padStart(2, "0");

    document.getElementById("hours").innerHTML =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").innerHTML =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").innerHTML =
        String(seconds).padStart(2, "0");
}

updateCountdown();

const timer = setInterval(updateCountdown, 1000);


document.addEventListener("DOMContentLoaded", () => {

    const tabs = document.querySelectorAll(".tab-btn");
    const cards = document.querySelectorAll(".service-card");

    tabs.forEach(tab => {

        tab.addEventListener("click", () => {

            tabs.forEach(btn =>
                btn.classList.remove("active")
            );

            tab.classList.add("active");

            const filter = tab.dataset.filter;

            cards.forEach(card => {

                if (
                    filter === "all" ||
                    card.dataset.category === filter
                ) {

                    card.style.display = "";

                } else {

                    card.style.display = "none";

                }

            });

        });

    });

});

$(".showcaseSlider").owlCarousel({
    loop:true,
    margin:20,
    nav:true,
    dots:false,
    autoplay:true,
    autoplayTimeout:4000,

    responsive:{
        0:{
            items:1
        },
        768:{
            items:2
        },
        1200:{
            items:4
        },
        1400:{
            items:5
        }
    }
});

$('.productSlider').owlCarousel({
    loop:true,
    margin:20,
    nav:true,
    dots:false,
    autoplay:true,
    autoplayTimeout:4000,

    responsive:{
        0:{
            items:1
        },
        768:{
            items:2
        },
        1200:{
            items:4
        }
    }
});

$('.topRatedSlider').owlCarousel({
    loop:true,
    margin:20,
    nav:true,
    dots:false,
    autoplay:true,
    autoplayTimeout:3500,

    responsive:{
        0:{
            items:1
        },
        768:{
            items:2
        },
        1200:{
            items:4
        }
    }
});



$('.ads-banner-carousel').owlCarousel({
    loop:true,
    margin:20,
    nav:true,
    dots:false,
    responsive:{
        0:{
            items:1
        },
        768:{
            items:2
        },
        1200:{
            items:3
        }
    }
});

$('.storyVideoCarousel').owlCarousel({
    loop:true,
    margin:15,
    nav:true,
    dots:false,
    autoplay:true,
    autoplayTimeout:5000,
    autoplayHoverPause:true,
    smartSpeed:800,

    responsive:{
        0:{
            items:1
        },
        768:{
            items:2
        },
        1200:{
            items:5
        }
    }
});

$('video').prop({
    muted:true
});

$('video').each(function(){
    this.play();
});


function closeVideoWidget() {

    let video = document.getElementById('floatingVideo');

    video.pause();

    video.removeAttribute('src');

    video.load();

    document.getElementById('videoWidget').remove();
}
function toggleMute() {

    let video = document.getElementById('floatingVideo');
    let icon = document.getElementById('muteIcon');

    video.muted = !video.muted;

    if(video.muted){
        icon.className = 'fa-solid fa-volume-xmark';
    }else{
        icon.className = 'fa-solid fa-volume-high';
    }
}

$('.close-widget').on('click', function(){

    let video = $('#floatingVideo')[0];

    video.pause();
    video.currentTime = 0;

    $('#videoWidget').remove();

});

document.addEventListener('click', function() {

    const video = document.getElementById('floatingVideo');

    if(video){

        video.muted = false;

        video.play();

        let icon = document.getElementById('muteIcon');

        if(icon){
            icon.className = 'fa-solid fa-volume-high';
        }
    }

}, { once:true });
