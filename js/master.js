
// Check If Local Storage Have A Color Option
let mainColor = localStorage.getItem("color_option")
// console.log(mainColor)
if (mainColor!==null){
    document.documentElement.style.setProperty('--main-color',mainColor)
    // Remove Active Class From All Colors List Item
    document.querySelectorAll(".colors_list li").forEach(e=>{
        e.classList.remove("active")
        // Add Active Color On Element
        if(e.dataset.color ===mainColor){
            e.classList.add("active")
        }
    })
}

let backgroundInterval;
// Background Option
let backgroundOption = true;

// Check If There's Local Storage Random Background Item
let backgroundLocalItem = localStorage.getItem("background_option")

// Check If Random Background Local Storage Is Not Empty
if(backgroundLocalItem!==null){
    if(backgroundLocalItem==="true"){
        backgroundOption = true;
    }else{
        backgroundOption = false;
    }
    // Remove Active Class From All Span
    document.querySelectorAll(".random-background span").forEach(e=>{
        e.classList.remove("active")
    })

    if(backgroundLocalItem==="true"){
        document.querySelector(".random-background .yes").classList.add("active")
    }else{
        document.querySelector(".random-background .no").classList.add("active")
    }
}

// Open Setting Box 
document.querySelector(".toggle_setting .fa-gear").onclick = function(){
    // Toggle Class fa-spin For Rotation 
    this.classList.toggle("fa-spin")
    // Toggle Class open on On Setting Box
    document.querySelector(".setting_box").classList.toggle("open")
}
// Switch Colors
const colorsLi = document.querySelectorAll(".colors_list li")

colorsLi.forEach(li => {
    li.addEventListener("click", (e)=> {
        // Add color switching logic here
        document.documentElement.style.setProperty('--main-color',e.target.dataset.color)
        // Set Color On Local Storage
        localStorage.setItem('color_option', e.target.dataset.color)
        
        active(e)
    });
});

// Switch Random Background Option
const randomBackE = document.querySelectorAll(".random-background span")

randomBackE.forEach(span=>{
    span.addEventListener("click",(event)=>{
        // event.target.parentElement.querySelectorAll(".active").forEach(e=>{
        //     e.classList.remove("active");
        // })
        // event.target.classList.add("active")
        active(event)

        if(event.target.dataset.background==="yes"){
            backgroundOption=true
            ranomizeImg();

            localStorage.setItem("background_option",true)

        }else{
            backgroundOption=false
            clearInterval(backgroundInterval);
            localStorage.setItem("background_option",false)
        }
    })
})

let landingPage = document.querySelector(".landing_page");
let imgsArray = ["landing_back_1.avif","landing_back_2.avif","landing_back_3.avif","landing_back_5.avif"];

// Variable To Control The Interval


function ranomizeImg(){
    if(backgroundOption===true){
        backgroundInterval = setInterval(()=>{
            // Get Random Number
            let randomNumber = Math.floor(Math.random()* imgsArray.length)

            // Change Background Url
            landingPage.style.backgroundImage =`url("imgs/${imgsArray[randomNumber]}")`;
            landingPage.style.backgroundSize = 'cover';
        },10000)
    }
}
ranomizeImg()
// 
// 
let section = document.querySelector(".skills");

let spans = document.querySelectorAll(
".skills .progress span"
);

window.addEventListener("scroll", function () {

    if (window.scrollY >= section.offsetTop - 300) {

        spans.forEach((span) => {

            span.style.width =
            span.dataset.progress;

        });

    }

});
// 
// Create Popup With Image
let ourGallary = document.querySelectorAll(".gallery img")

ourGallary.forEach(img=>{
    img.addEventListener('click',(e)=>{

        // Create overlay
        let overLay = document.createElement("div");

        // Add class to overlay
        overLay.className = 'popup_overlay'

        // Append overlay to the body
        document.body.appendChild(overLay);

        // Create the popup box
        let popupBox = document.createElement("div")


        if(img.alt !==null){

            // Create heading
            let imgHeading = document.createElement("h3")

            // Create text for h3
            let imgText = document.createTextNode(img.alt)

            // Append text to the heading
            imgHeading.appendChild(imgText)

            // append heading to the popupbox
            popupBox.appendChild(imgHeading);
        }

        // Add class to popupbox
        popupBox.className = "popup_box";
        
        // Create the image 
        let popupImage = document.createElement("img")

        // Set image source
        popupImage.src = img.src;

        // Add image to popupbox
        popupBox.appendChild(popupImage);

        // Append the popupbox to body
        document.body.appendChild(popupBox)

        // create a close span
        let closeButton = document.createElement("span");

        // Create closebutton text(X)
        let closeText = document.createTextNode("X");

        // Append text to closebutton
        closeButton.appendChild(closeText);

        // Add class to button
        closeButton.className ="close_button";

        // Add clode button to popupbox
        popupBox.appendChild(closeButton)
    })

})
// Close popup
document.addEventListener("click",(e)=>{

    if (e.target.className==="close_button"){
        //remove the current popup
        e.target.parentNode.remove()
        // remove overlay
        document.querySelector(".popup_overlay").remove()
    }
})

// Select Bullets
const allBullets = document.querySelectorAll(".nav_bullets .bullet");
const allLinks = document.querySelectorAll(".links a")

function scrollInView (element){
    element.forEach(ele=>{
        ele.addEventListener("click",e=>{
            document.querySelector(e.target.dataset.section).scrollIntoView({
                behavior: "smooth"
            })
        })
    })
}
scrollInView(allBullets)
scrollInView(allLinks)

function active(el){
    el.target.parentElement.querySelectorAll(".active").forEach(ele=>{
        ele.classList.remove("active")
    })
    el.target.classList.add("active")
}

let bulletsSpan = document.querySelectorAll(".bullets_option span")
let bulletsContainer = document.querySelector(".nav_bullets");
let bulletsLocalItem = localStorage.getItem("bullets_option")

if(bulletsLocalItem!==null){
    bulletsSpan.forEach(span=>{
        span.classList.remove("active")
    })
    if(bulletsLocalItem==="block"){
        bulletsContainer.style.display="block"
        document.querySelector(".bullets_option .yes").classList.add("active")
    }else{
        bulletsContainer.style.display="none"
        document.querySelector(".bullets_option .no").classList.add("active")
    }
}


bulletsSpan.forEach(span=>{
    span.addEventListener("click",(e)=>{
            if(span.dataset.display==="yes"){
            bulletsContainer.style.display="block";
            localStorage.setItem("bullets_option","block")
        }else{
            bulletsContainer.style.display="none"
            localStorage.setItem("bullets_option","none")
        }
        active(e)
    })
})

// Reset Setting
document.querySelector(".reset_option").onclick = ()=>{
    localStorage.removeItem("color_option")
    localStorage.removeItem("background_option")
    localStorage.removeItem("bullets_option")

    window.location.reload()
}
// 
let toggleMenu = document.querySelector(".toggle_menu");
let links = document.querySelector(".links");

toggleMenu.onclick = function (e) {
    e.stopPropagation()
    toggleMenu.classList.toggle("menu_active")
    links.classList.toggle("open");
};

// Close menu
document.addEventListener("click",(e)=>{
    if(e.target !== toggleMenu && e.target !== links){
    // check if menu is open
        if(links.classList.contains("open")){
            toggleMenu.classList.toggle("menu_active");
            links.classList.toggle("open")
        }
    }
})
// Stop propagation
links.onclick =function(e){
    e.stopPropagation()
}