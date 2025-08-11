//Menu Hamburger
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector(".nav");

hamburger.addEventListener("click", () => nav.classList.toggle("active"));

// scrolled
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header");
  header.classList.toggle("scrolled", window.scrollY > 10);
});

// SWIPER
const swiper = new Swiper('.swiper', {
  loop: true,

  autoplay: {
    delay: 4000,
    disableOnInteraction: false
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev'
  },
});

// diferenciais
const itens = [
  { icon: "bi-emoji-smile", label: "Gestão das Emoções" },
  { icon: "bi-emoji-laughing", label: "Neurociência" },
  { icon: "bi-phone", label: "Cultura Digital" },
  { icon: "bi-heart", label: "Olhar de Mãe" },
  { icon: "bi-list-check", label: "Foco nos Resultados" },
  { icon: "bi-trophy", label: "Incentivo ao Esporte" },
  { icon: "bi-mortarboard", label: "Escola de Referência" },
  { icon: "bi-lightning", label: "Empreendedorismo" },
  { icon: "bi-lightbulb", label: "Criatividade" },
];

const wrapper = document.getElementById("diferenciais-wrapper");

itens.forEach(item => {
  const slide = document.createElement("div");
  slide.className = "swiper-slide diferencial-item";
  slide.innerHTML = `
        <i class="bi ${item.icon}"></i>
        <p>${item.label}</p>
      `;
  wrapper.appendChild(slide);
});

const swiperDiferenciais = new Swiper('.diferenciais-swiper', {
  loop: true,
  autoplay: {
    delay: 2000,
    disableOnInteraction: false,
  },
  breakpoints: {
    0: {
      slidesPerView: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPerView: 3,
      spaceBetween: 30,
    },
    1024: {
      slidesPerView: 4,
      spaceBetween: 40,
    }
  }
});

swiperDiferenciais.update(); // força reavaliação após inserção dinâmica



