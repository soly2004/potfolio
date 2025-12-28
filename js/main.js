




document.addEventListener("DOMContentLoaded", function () {
    
    var filterButtons = document.querySelectorAll(".portfolio-filter");
    var portfolioItem = document.querySelectorAll(".portfolio-item");
    var themeToggleBtn = document.getElementById("theme-toggle-button");
    var html = document.documentElement;
    var settingsToggle = document.getElementById("settings-toggle");
    var settingsSidebar = document.getElementById("settings-sidebar");
    var closeSettings = document.getElementById("close-settings");
    var scrollBtn = document.getElementById("scroll-to-top");
    var fontOptions = document.querySelectorAll(".font-option");
    var sections = document.querySelectorAll('section[id]');
    var carousel = document.getElementById("testimonials-carousel");
    var reset = document.getElementById("reset-settings");
    var navLinks = document.querySelectorAll('.nav-links a');
    var nextBtn = document.getElementById("next-testimonial");
var prevBtn = document.getElementById("prev-testimonial");
var indicators = document.querySelectorAll(".carousel-indicator");
var cards = document.querySelectorAll(".testimonial-card");
    // 2. PORTFOLIO FILTERING
    for (let i = 0; i < filterButtons.length; i++) {
        filterButtons[i].addEventListener("click", function () {
            var category = filterButtons[i].getAttribute("data-filter");
            for (let j = 0; j < filterButtons.length; j++) {
                filterButtons[j].classList.remove("active");
            }
            filterButtons[i].classList.add("active");

            for (let k = 0; k < portfolioItem.length; k++) {
                var itemCategory = portfolioItem[k].getAttribute("data-category");
                if (category === "all" || category === itemCategory) {
                    portfolioItem[k].style.display = "block";
                } else {
                    portfolioItem[k].style.display = "none";
                }
            }
        });
    }

    // 3. THEME TOGGLE (With Safety Check)
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", function () {
            html.classList.toggle("dark");
            var isDark = html.classList.contains("dark");
            themeToggleBtn.setAttribute("aria-pressed", isDark);
            localStorage.setItem("theme", isDark ? "dark" : "light");
        });
    }

    // 4. SETTINGS SIDEBAR
    if (settingsToggle && settingsSidebar) {
        settingsToggle.addEventListener("click", function () {
            settingsSidebar.classList.remove("translate-x-full");
            settingsSidebar.classList.add("translate-x-0");
            settingsToggle.setAttribute("aria-expanded", "true");
            settingsSidebar.setAttribute("aria-hidden", "false");
        });
    }

    if (closeSettings && settingsSidebar) {
        closeSettings.addEventListener("click", function () {
            settingsSidebar.classList.remove("translate-x-0");
            settingsSidebar.classList.add("translate-x-full");
            settingsToggle.setAttribute("aria-expanded", "false");
            settingsSidebar.setAttribute("aria-hidden", "true");
        });
    }

    // 5. SCROLL TO TOP (Fixed the pageYOffset typo)
    if (scrollBtn) {
        window.addEventListener("scroll", () => {
            // Note the capital 'O' in pageYOffset
            if (window.pageYOffset > 300) {
                scrollBtn.classList.remove("opacity-0", "invisible");
                scrollBtn.classList.add("opacity-100", "visible");
            } else {
                scrollBtn.classList.remove("opacity-100", "visible");
                scrollBtn.classList.add("opacity-0", "invisible");
            }
        });

        scrollBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
        });
    }

    // 6. APPLY SAVED THEME ON LOAD
    if (localStorage.getItem("theme") === "dark") {
        html.classList.add("dark");
    }
    window.addEventListener('scroll', function () {
    let current = '';

    for (let i = 0; i < sections.length; i++) {
        var sectionTop = sections[i].offsetTop - 120
        var sectionHeight = sections[i].offsetHeight

        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = sections[i].getAttribute('id')
        }
    }

    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove('active')
        if (navLinks[i].getAttribute('href') === '#' + current) {
            navLinks[i].classList.add('active')
        }
    }
})


fontOptions.forEach(option => {
    option.addEventListener("click", function () {
        fontOptions.forEach(o => {
            o.classList.remove("active")
            o.setAttribute("aria-checked", "false")
        })
        option.classList.add("active")
        option.setAttribute("aria-checked", "true")
        document.body.style.fontFamily = option.dataset.font
    })
})
reset.addEventListener("click", function () {
    document.body.style.fontFamily = "tajawal"
    fontOptions.forEach(o => {
        o.classList.remove("active")
        o.setAttribute("aria-checked", "false")
    })
    document.querySelector('.font-option[data-font="tajawal"]')?.classList.add("active")
})
let currentIndex = 0
var CARD_WIDTH = 100 / 3

function updateCarousel() {
  carousel.style.transform = `translateX(${currentIndex * CARD_WIDTH}%)`
  for (var i = 0; i < indicators.length; i++) {
    if (i === currentIndex) {
      indicators[i].classList.add("bg-accent")
      indicators[i].classList.remove("bg-slate-400")
      indicators[i].setAttribute("aria-selected", "true")
    } else {
      indicators[i].classList.remove("bg-accent")
      indicators[i].classList.add("bg-slate-400")
      indicators[i].setAttribute("aria-selected", "false")
    }
  }
}

nextBtn.addEventListener("click", function () {
  if (currentIndex < cards.length - 3) {
    currentIndex++
  } else {
    currentIndex = 0
  }
  updateCarousel()
})

prevBtn.addEventListener("click", function () {
  if (currentIndex > 0) {
    currentIndex--
  } else {
    currentIndex = cards.length - 3
  }
  updateCarousel()
})

for (var i = 0; i < indicators.length; i++) {
  (function(index) {
    indicators[index].addEventListener("click", function () {
      currentIndex = index
      updateCarousel()
    })
  })(i)
}

updateCarousel()




});

















// //variables 

// var filterButtons=document.querySelectorAll(".portfolio-filter");
// var portfolioItem=document.querySelectorAll(".portfolio-item");
// var themeToggleBtn=document.getElementById("theme-toggle-button");
// var html=document.documentElement;
// var settingsToggle=document.getElementById("settings-toggle");
// var settingsSidebar=document.getElementById("settings-sidebar");
// var closeSettings=document.getElementById("close-settings");
// //events

// for(let i=0;i<filterButtons.length;i++){
//     filterButtons[i].addEventListener("click",function(){
//         var category=filterButtons[i].getAttribute("data-filter")

//         for(let j=0;j<filterButtons.length;j++){

//             //?????????? active state>?

//             filterButtons[j].classList.remove("active")
//         }
//         filterButtons[i].classList.add("active")

//         for (let k = 0; k < portfolioItem.length; k++) {
//             var itemCategory = portfolioItem[k].getAttribute("data-category");
//             if (category === "all" || category === itemCategory) {
//                 portfolioItem[k].style.display = "block"; 
//             } else {
//                 portfolioItem[k].style.display = "none";  
//             }
// }})
// }
// themeToggleBtn.addEventListener("click",function(){
//     html.classList.toggle("dark");
//     var isDark=html.classList.contains("dark"); //does it contain dark??
//     themeToggleBtn.setAttribute("aria-pressed",isDark);  //to show the button toggle option changed
//     if (isDark) {
//         localStorage.setItem("theme", "dark");
//     } else {
//         localStorage.setItem("theme", "light");
//     }

// })

// settingsToggle.addEventListener("click",function(){
//     settingsSidebar.classList.remove("translate-x-full");
//     settingsSidebar.classList.add("translate-x-0");

//     settingsToggle.setAttribute("aria-expanded","true");
//     settingsSidebar.setAttribute("aria-hidden","false");
// })
// closeSettings.addEventListener("click",function(){
//      settingsSidebar.classList.remove("translate-x-0")
//      settingsSidebar.classList.add("translate-x-full")

//     settingsToggle.setAttribute("aria-expanded","false");
//     settingsSidebar.setAttribute("aria-hidden","true");
// })

// document.addEventListener("DOMContentLoaded",()=>{
//     var scrollBtn=document.getElementById("scroll-to-top");
//     window.addEventListener("scroll",()=>{
//         if(window.pageYoffset >300){
//             scrollBtn.classList.remove("opacity-0","invisible");
//             scrollBtn.classList.add("opacity-100","visible");
//         }else{
//             scrollBtn.classList.remove("opacity-100","visible");
//             scrollBtn.classList.add("opacity-0","invisible");
//         }
//     })
//     scrollBtn.addEventListener("click",()=>{
//         window.scrollTo({
//             top:0,
//             behavior:"smooth"
//         })
//     })
// })


// //functions
