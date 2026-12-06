document.addEventListener("DOMContentLoaded", function () {
    const navCollapse = document.querySelector(".navbar-collapse");
    const navLinks = document.querySelectorAll(".navbar-collapse .nav-link");

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (link.classList.contains("dropdown-toggle")) return;

        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse);
        if (bsCollapse) {
          bsCollapse.hide();
        }
      });
    });
  });


let visitors = +(localStorage.getItem("visitorCount"));
if (visitors == null) {
    visitors = 1;
}
else {
    visitors++;
}
localStorage.setItem("visitorCount", visitors);
document.getElementById("visitor-counter").innerText = visitors;

let ticker = document.getElementById("ticker");
function updateclock() {

    let now = new Date();
    let date = now.toLocaleDateString(undefined, {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });
    let time = now.toLocaleTimeString();
    ticker.textContent = `✦  `
        + `Mountain Mania  ✦  ${date}  ✦  ${time}  ✦  `
        + (window.currentLocation || 'Location unavailable')
        + `  ✦ `;

}
updateclock();
setInterval(() => {
    updateclock()
}, 1000);
if ('geolocation' in navigator) {
    navigator.geolocation.getCurrentPosition(
        pos => {
            window.currentLocation =
                `${pos.coords.latitude.toFixed(2)}°, ${pos.coords.longitude.toFixed(2)}°`;

            updateClock();
        },
        () => {
            window.currentLocation = 'Location permission not granted';
            updateClock();
        },
        { timeout: 7000 }
    );
}


const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15 
      }
    );

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => link.classList.remove('active'));
            const id = entry.target.getAttribute('id');
            const activeLink = document.querySelector(`nav a[href="#${id}"]`);
            if (activeLink) {
              activeLink.classList.add('active');
            }
          }
        });
      },
      {
        threshold: 0.5
      }
    );

    sections.forEach((section) => {
      revealObserver.observe(section);
      navObserver.observe(section);
    });

    function aosinit(){
      AOS.init({
        duration:2200,
        once:false,
        offset:0,
        disable: window.innerWidth < 768
      })
    }
    window.addEventListener('load',aosinit)