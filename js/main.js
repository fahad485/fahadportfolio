/* ==========================================
   MAIN.JS
   Md Fahad Ali Research Portfolio
========================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =====================================
       Loader
    ===================================== */

    const loader = document.querySelector(".loader");

    if(loader){

        window.addEventListener("load",()=>{

            loader.classList.add("hide");

        });

    }

    /* =====================================
       Sticky Navbar
    ===================================== */

    const navbar=document.querySelector(".navbar");

    if(navbar){
    window.addEventListener("scroll",()=>{

        if(window.scrollY>80){

            navbar.style.padding="18px 7%";

            navbar.style.boxShadow="0 10px 25px rgba(0,0,0,.08)";

        }

        else{

            navbar.style.padding="25px 7%";

            navbar.style.boxShadow="0 2px 10px rgba(0,0,0,.05)";

        }

    });
    }

    /* =====================================
       Mobile Menu
    ===================================== */

    const menu=document.querySelector(".menu-toggle");

    const nav=document.querySelector(".nav-links");

    if(menu){

        menu.addEventListener("click",()=>{

            nav.classList.toggle("active");

            menu.classList.toggle("open");

        });

    }

    /* =====================================
       Dark Mode
    ===================================== */

    const darkBtn=document.querySelector(".dark-toggle");

    if(darkBtn){

        darkBtn.addEventListener("click",()=>{

            document.body.classList.toggle("dark");

            localStorage.setItem(
                "theme",
                document.body.classList.contains("dark")
                ? "dark"
                : "light"
            );

        });

    }

    if(localStorage.getItem("theme")==="dark"){

        document.body.classList.add("dark");

    }

    /* =====================================
       Scroll Progress Bar
    ===================================== */

    const progress=document.getElementById("progressBar");

    if(progress){

        window.addEventListener("scroll",()=>{

            let winScroll=document.documentElement.scrollTop;

            let height=document.documentElement.scrollHeight-document.documentElement.clientHeight;

            let scrolled=(winScroll/height)*100;

            progress.style.width=scrolled+"%";

        });

    }

    /* =====================================
       Back To Top
    ===================================== */

    const topBtn=document.querySelector(".backToTop");

    if(topBtn){

        window.addEventListener("scroll",()=>{

            if(window.scrollY>400){

                topBtn.classList.add("show");

            }

            else{

                topBtn.classList.remove("show");

            }

        });

        topBtn.addEventListener("click",()=>{

            window.scrollTo({

                top:0,

                behavior:"smooth"

            });

        });

    }

    /* =====================================
       Scroll Reveal
    ===================================== */

    const reveal=document.querySelectorAll(

        ".fade-up,.fade-left,.fade-right,.zoom"

    );

    const observer=new IntersectionObserver(

        entries=>{

            entries.forEach(entry=>{

                if(entry.isIntersecting){

                    entry.target.classList.add("show");

                }

            });

        },

        {

            threshold:.15

        }

    );

    reveal.forEach(el=>observer.observe(el));

    /* =====================================
       Counter Animation
    ===================================== */

    const counters=document.querySelectorAll(".counter");

    counters.forEach(counter=>{

        const update=()=>{

            const target=+counter.getAttribute("data-target");

            const current=+counter.innerText;

            const increment=target/120;

            if(current<target){

                counter.innerText=Math.ceil(current+increment);

                setTimeout(update,15);

            }

            else{

                counter.innerText=target;

            }

        };

        update();

    });

    /* =====================================
       Active Navigation
    ===================================== */

    const current=location.pathname.split("/").pop();

    document.querySelectorAll(".nav-links a").forEach(link=>{

        if(link.getAttribute("href")===current){

            link.classList.add("active");

        }

    });

});


/* =====================================
Typing Effect
===================================== */

const typing=document.querySelector(".typing");

if(typing){

const words=[

"Plant Scientist",

"MSc Plant Science",

"Plant Researcher",

"Molecular Plant Biology"

];

let wordIndex=0;

let charIndex=0;

let deleting=false;

function type(){

const currentWord=words[wordIndex];

if(!deleting){

typing.textContent=currentWord.substring(0,charIndex++);

if(charIndex>currentWord.length){

deleting=true;

setTimeout(type,1200);

return;

}

}

else{

typing.textContent=currentWord.substring(0,charIndex--);

if(charIndex<0){

deleting=false;

wordIndex=(wordIndex+1)%words.length;

}

}

setTimeout(type,deleting?50:100);

}

type();

}
