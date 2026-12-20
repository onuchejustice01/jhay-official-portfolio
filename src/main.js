import './style.css'
import AOS from 'aos'
import 'aos/dist/aos.css'


// for menu toggle button and nav bar

const menuBtn = document.querySelector('#menu-btn');
const mobileMenu = document.querySelector('#mobile-menu');

menuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');

  const isOpen = !mobileMenu.classList.contains('hidden');

  menuBtn.setAttribute('aria-expanded', isOpen);
});

// Close menu when a link is clicked
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  });
});

// js for projects scrolling
const projects = [
  {
    name: "Nutri Track",
    description: "Nutrition & Wellness Platform",
    image: "/nutritrack-prev.png",
    live: "https://jhay-nutri-track.vercel.app/",
    github: "https://github.com/onuchejustice01/justice-nutri-track-landing-page"
  },
  {
    name: "Bliss Analytics",
    description: "Data Analytics Dashboard",
    image: "/blissanalytics-prev.png",
    live: "https://bliss-analytics.vercel.app/",
    github: "https://github.com/onuchejustice01/bliss-analytic-landing-page"
  },
  {
    name: "Afro Learn",
    description: "Online Learning Platform",
    image: "/afrolearn-prev.png",
    live: "https://afro-learn-ten.vercel.app/",
    github: "https://github.com/onuchejustice01/Afrolearn-landing-page"
  },
  {
    name: "Jhay's Blog",
    description: "Full-Stack Technology Blog",
    image: "/jhays-blog.jpg",
    live: "https://jhay-blog-bovb.vercel.app",
    github: "https://github.com/onuchejustice01/jhay-blog.git "
  },
  {
    name: "Project Five",
    description: "Web Application",
    image: "/",
    live: "#",
    github: "#"
  },
  {
    name: "Project Six",
    description: "Web Application",
    image: "/assets/project-6.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Seven",
    description: "Web Application",
    image: "/assets/project-7.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Eight",
    description: "Web Application",
    image: "/assets/project-8.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Nine",
    description: "Web Application",
    image: "/assets/project-9.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Ten",
    description: "Web Application",
    image: "/assets/project-10.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Eleven",
    description: "Web Application",
    image: "/assets/project-11.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Twelve",
    description: "Web Application",
    image: "/assets/project-12.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Thirteen",
    description: "Web Application",
    image: "/assets/project-13.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Fourteen",
    description: "Web Application",
    image: "/assets/project-14.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Fifteen",
    description: "Web Application",
    image: "/assets/project-15.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Sixteen",
    description: "Web Application",
    image: "/assets/project-16.png",
    live: "#",
    github: "#"
  },
  {
    name: "Project Seventeen",
    description: "Web Application",
    image: "/assets/project-17.png",
    live: "#",
    github: "#"
  }
];

const projectsTrack = document.querySelector("#projects-track");
const projectsCarousel = document.querySelector("#projects-carousel");
const projectsPrev = document.querySelector("#projects-prev");
const projectsNext = document.querySelector("#projects-next");
const projectsCounter = document.querySelector("#projects-counter");

let currentProjectIndex = 0;

const externalLinkIcon = `
  <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
    <path stroke-linecap="round" stroke-linejoin="round" d="M14 3h7v7m-1-6-9 9"/>
    <path stroke-linecap="round" stroke-linejoin="round" d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
  </svg>
`;

projects.forEach((project) => {
  const slide = document.createElement("article");

  slide.className = "project-slide w-full shrink-0 px-2 sm:w-1/2 xl:w-1/3";

  slide.innerHTML = `
    <div class="group h-full overflow-hidden rounded-2xl border border-white/10 bg-[#07152F]/70 transition duration-300 hover:border-[#0066FF]/50">

      <a
        href="${project.live}"
        target="_blank"
        rel="noopener noreferrer"
        class="block overflow-hidden"
      >
        <img
          src="${project.image}"
          alt="${project.name} preview"
          class="h-40 w-full object-cover object-top transition duration-500 group-hover:scale-105"
        >
      </a>

      <div class="p-4">

        <h3 class="text-lg font-semibold text-white">
          ${project.name}
        </h3>

        <p class="mt-1 text-sm text-gray-400">
          ${project.description}
        </p>

        <div class="mt-4 flex items-center gap-3 text-sm">

          <a
            href="${project.live}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-blue-400 transition hover:text-blue-300"
          >
            Live Site
            ${externalLinkIcon}
          </a>

          <span class="text-white/20">|</span>

          <a
            href="${project.github}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-1.5 text-blue-400 transition hover:text-blue-300"
          >
            GitHub
            ${externalLinkIcon}
          </a>

        </div>

      </div>

    </div>
  `;

  projectsTrack.appendChild(slide);
});

function getProjectsPerView() {
  if (window.innerWidth >= 1280) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function updateProjectsCarousel() {
  const projectsPerView = getProjectsPerView();

  const maxIndex = Math.max(
    0,
    projects.length - projectsPerView
  );

  currentProjectIndex = Math.min(currentProjectIndex, maxIndex);

  const slideWidth = projectsCarousel.clientWidth / projectsPerView;

  projectsTrack.style.transform =
    `translateX(-${currentProjectIndex * slideWidth}px)`;

  projectsPrev.disabled = currentProjectIndex === 0;
  projectsNext.disabled = currentProjectIndex === maxIndex;

  const firstProject = currentProjectIndex + 1;

  const lastProject = Math.min(
    currentProjectIndex + projectsPerView,
    projects.length
  );

  projectsCounter.textContent =
    `${firstProject}–${lastProject} of ${projects.length} projects`;
}

projectsNext.addEventListener("click", () => {
  const maxIndex = Math.max(
    0,
    projects.length - getProjectsPerView()
  );

  if (currentProjectIndex < maxIndex) {
    currentProjectIndex++;
    updateProjectsCarousel();
  }
});

projectsPrev.addEventListener("click", () => {
  if (currentProjectIndex > 0) {
    currentProjectIndex--;
    updateProjectsCarousel();
  }
});

window.addEventListener("resize", updateProjectsCarousel);

let touchStartX = 0;
let touchEndX = 0;

projectsCarousel.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].screenX;
});

projectsCarousel.addEventListener("touchend", (event) => {
  touchEndX = event.changedTouches[0].screenX;

  const swipeDistance = touchStartX - touchEndX;

  if (swipeDistance > 50) {
    projectsNext.click();
  }

  if (swipeDistance < -50) {
    projectsPrev.click();
  }
});

updateProjectsCarousel();



// <!--for animation of the afro learning page -->
AOS.init({
    duration: 1700,
    once: false,
    offset: 100,

});