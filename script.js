/* ========== TYPING EFFECT ========== */

const words = [
"Software Developer",
"Core Java Developer",
"Full Stack Developer",
"Backend Developer",
"Spring Boot Developer"
];

let wordIndex = 0;
let charIndex = 0;

const typing = document.getElementById("typing");

function typeEffect(){

    if(charIndex < words[wordIndex].length){

        typing.textContent += words[wordIndex].charAt(charIndex);
        charIndex++;
        setTimeout(typeEffect,100);

    }else{

        setTimeout(eraseEffect,1500);

    }

}

function eraseEffect(){

    if(charIndex > 0){

        typing.textContent =
        words[wordIndex].substring(0,charIndex-1);

        charIndex--;
        setTimeout(eraseEffect,50);

    }else{

        wordIndex++;

        if(wordIndex >= words.length){
            wordIndex = 0;
        }

        setTimeout(typeEffect,300);

    }

}

if(typing) typeEffect();


/* ========== NAVBAR: scrolled background + active link ========== */

const navbar = document.getElementById("navbar");
const navLinks = document.querySelectorAll(".nav-link");
const mobileNavLinks = document.querySelectorAll(".mobile-link");
const allSections = document.querySelectorAll("section[id]");

function updateNavbar(){

    if(window.scrollY > 40){
        navbar.classList.add("scrolled");
    }else{
        navbar.classList.remove("scrolled");
    }

    let currentSection = "";

    allSections.forEach(section=>{
        const sectionTop = section.getBoundingClientRect().top;
        if(sectionTop < window.innerHeight * 0.4){
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link=>{
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + currentSection){
            link.classList.add("active");
        }
    });

    mobileNavLinks.forEach(link=>{
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + currentSection){
            link.classList.add("active");
        }
    });

}

window.addEventListener("scroll", updateNavbar);
updateNavbar();


/* ========== MOBILE MENU TOGGLE ========== */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const mobileOverlay = document.getElementById("mobileOverlay");
const mobileLinks = document.querySelectorAll(".mobile-link");
const menuIcon = menuBtn.querySelector("i");

function openMobileMenu(){
    mobileMenu.classList.add("open");
    mobileOverlay.classList.add("open");
    menuIcon.classList.remove("fa-bars");
    menuIcon.classList.add("fa-xmark");
    document.body.style.overflow = "hidden";
}

function closeMobileMenu(){
    mobileMenu.classList.remove("open");
    mobileOverlay.classList.remove("open");
    menuIcon.classList.remove("fa-xmark");
    menuIcon.classList.add("fa-bars");
    document.body.style.overflow = "";
}

menuBtn.addEventListener("click", ()=>{
    if(mobileMenu.classList.contains("open")){
        closeMobileMenu();
    }else{
        openMobileMenu();
    }
});

mobileOverlay.addEventListener("click", closeMobileMenu);

mobileLinks.forEach(link=>{
    link.addEventListener("click", closeMobileMenu);
});


/* ========== SCROLL REVEAL (shared helper) ========== */

function revealOnScroll(elements, activeClass){
    elements.forEach(el=>{
        const top = el.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            el.classList.add(activeClass);
        }
    });
}


/* ========== ABOUT REVEAL ========== */

const aboutSection = document.querySelector(".about");

window.addEventListener("scroll", () => {
    revealOnScroll([aboutSection], "show");
});


/* ========== STATS COUNTERS (scroll-triggered, run once) ========== */

const statsSection = document.querySelector(".stats-section");
const counters = document.querySelectorAll(".stat-number");
let countersStarted = false;

function animateCounters(){

    if(countersStarted) return;
    countersStarted = true;

    counters.forEach(counter => {

        const target = Number(counter.getAttribute("data-target"));
        let count = 0;

        const step = Math.max(1, Math.ceil(target / 40));

        const update = () => {

            count += step;

            if(count < target){
                counter.innerText = count;
                setTimeout(update, 40);
            }else{
                counter.innerText = target;
            }

        };

        update();

    });

}

window.addEventListener("scroll", () => {
    if(statsSection){
        const top = statsSection.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            animateCounters();
        }
    }
});


/* ========== EDUCATION TIMELINE REVEAL ========== */

const educationCards = document.querySelectorAll('.timeline-item');

window.addEventListener('scroll', () => {
    revealOnScroll(educationCards, "show");
});


/* ========== PORTFOLIO TABS (Certificates / Tech Stack) ========== */

const tabButtons = document.querySelectorAll('.tab-btn');

tabButtons.forEach(btn => {

    btn.addEventListener('click', () => {

        const tabId = btn.getAttribute('data-tab');

        document.querySelectorAll('.tab-content').forEach(tab=>{
            tab.classList.remove('active-content');
        });

        tabButtons.forEach(b=>{
            b.classList.remove('active');
        });

        document.getElementById(tabId).classList.add('active-content');
        btn.classList.add('active');

        revealOnScroll(
            document.querySelectorAll('#' + tabId + ' .portfolio-card'),
            "show"
        );

    });

});


/* ========== PORTFOLIO CARD REVEAL (Certificates) ========== */

const portfolioCards = document.querySelectorAll('.portfolio-card');

window.addEventListener('scroll', () => {
    revealOnScroll(portfolioCards, "show");
});


/* ========== TECH STACK MARQUEE: pause on hover / touch ========== */

const marqueeWrap = document.getElementById('marqueeWrap');
const marqueeTrack = document.getElementById('marqueeTrack');

if(marqueeWrap && marqueeTrack){

    marqueeWrap.addEventListener('mouseenter', () => {
        marqueeTrack.classList.add('paused');
    });

    marqueeWrap.addEventListener('mouseleave', () => {
        marqueeTrack.classList.remove('paused');
    });

    marqueeWrap.addEventListener('touchstart', () => {
        marqueeTrack.classList.add('paused');
    }, { passive:true });

    marqueeWrap.addEventListener('touchend', () => {
        setTimeout(()=> marqueeTrack.classList.remove('paused'), 600);
    });

}


/* ========== PROJECT CARDS: click to flip ========== */

const projectCards = document.querySelectorAll('.project-card');

window.addEventListener('scroll', () => {
    revealOnScroll(projectCards, "show");
});

projectCards.forEach(card => {

    card.addEventListener('click', () => {
        card.classList.toggle('flipped');
    });

    card.addEventListener('keydown', (e) => {
        if(e.key === 'Enter' || e.key === ' '){
            e.preventDefault();
            card.classList.toggle('flipped');
        }
    });

});


/* ========== CONTACT REVEAL ========== */

const contactSection = document.querySelector('.contact');

window.addEventListener('scroll', () => {
    revealOnScroll([contactSection], "show-contact");
});


/* ========== EMAILJS CONFIG ========== */
/* Sign up free at https://www.emailjs.com, create an Email Service + Template,
   then paste your own IDs below. Template should use variables:
   {{from_name}}, {{reply_to}}, {{subject}}, {{message}} */

const EMAILJS_PUBLIC_KEY = "bmBWpOryKzE9g0frr";
const EMAILJS_SERVICE_ID = "service_3ktbmc7";
const EMAILJS_TEMPLATE_ID = "template_3eglxqt";

if(typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY"){
    emailjs.init(EMAILJS_PUBLIC_KEY);
}


/* ========== CONTACT FORM: sends email via EmailJS (falls back to mail app) ========== */

const contactForm = document.getElementById('contactForm');
const contactSubmitBtn = document.getElementById('contactSubmitBtn');
const formStatus = document.getElementById('formStatus');

function setFormStatus(message, type){
    if(!formStatus) return;
    formStatus.textContent = message;
    formStatus.className = 'form-status' + (type ? ' ' + type : '');
}

if(contactForm){

    contactForm.addEventListener('submit', function(e){

        e.preventDefault();

        const name = document.getElementById('cName').value.trim();
        const email = document.getElementById('cEmail').value.trim();
        const subject = document.getElementById('cSubject').value.trim();
        const message = document.getElementById('cMessage').value.trim();

        const emailJsReady = typeof emailjs !== "undefined" && EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY";

        if(emailJsReady){

            const btnLabel = contactSubmitBtn.querySelector('.btn-label');
            contactSubmitBtn.disabled = true;
            if(btnLabel) btnLabel.textContent = "Sending…";
            setFormStatus("Sending your message…", "");

            emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
                from_name: name,
                reply_to: email,
                subject: subject,
                message: message
            }).then(() => {

                setFormStatus("Message sent! I'll get back to you soon.", "success");
                showToast("Message sent successfully!");
                contactForm.reset();

            }).catch(() => {

                setFormStatus("Couldn't send right now — opening your mail app instead.", "error");
                sendViaMailto(name, email, subject, message);

            }).finally(() => {

                contactSubmitBtn.disabled = false;
                if(btnLabel) btnLabel.textContent = "Send Message";

            });

        }else{

            sendViaMailto(name, email, subject, message);
            contactForm.reset();

        }

    });

}

function sendViaMailto(name, email, subject, message){

    const mailSubject = encodeURIComponent(subject || `Portfolio enquiry from ${name}`);
    const mailBody = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
    );

    window.location.href = `mailto:vigneshmr747@gmail.com?subject=${mailSubject}&body=${mailBody}`;

    showToast("Opening your mail app to send the message…");

}

function showToast(message){

    let toast = document.querySelector('.toast');

    if(!toast){
        toast = document.createElement('div');
        toast.className = 'toast';
        document.body.appendChild(toast);
    }

    toast.textContent = message;
    toast.classList.add('show');

    setTimeout(()=>{
        toast.classList.remove('show');
    }, 3000);

}


/* ========== CV DOWNLOAD TOAST ========== */

const cvBtn = document.getElementById('cvBtn');
if(cvBtn){
    cvBtn.addEventListener('click', () => {
        showToast("Downloading resume…");
    });
}


/* ========== FOOTER ICON HOVER ========== */

const icons = document.querySelectorAll(".footer-social a");

icons.forEach(icon => {

    icon.addEventListener("mouseenter", () => {
        icon.style.transform = "translateY(-5px) scale(1.1)";
    });

    icon.addEventListener("mouseleave", () => {
        icon.style.transform = "translateY(0) scale(1)";
    });

});


/* ========== RUN ALL REVEAL CHECKS ONCE ON LOAD ========== */

window.addEventListener('load', () => {
    revealOnScroll([aboutSection], "show");
    revealOnScroll(educationCards, "show");
    revealOnScroll(portfolioCards, "show");
    revealOnScroll(projectCards, "show");
    revealOnScroll([contactSection], "show-contact");

    if(statsSection){
        const top = statsSection.getBoundingClientRect().top;
        if(top < window.innerHeight - 100){
            animateCounters();
        }
    }
});