// let lastScrollTop = 0;
// const header = document.getElementById('header');

// window.addEventListener('scroll', () => {
//   let scrollTop = window.scrollY || document.documentElement.scrollTop;

//   if (scrollTop > 100) { // Show header after scrolling down 100px
//     header.classList.add('show');
//   } else {
//     header.classList.remove('show');
//   }

//   lastScrollTop = scrollTop;
// });


const closeIcon = document.querySelector(".nike-search-cancel");
const panel = document.querySelector(".search-container")

const selector = () => {
    panel.classList.add('active')
}
const closing = () => {
    panel.classList.remove('active')
}

const backIcon = document.querySelector(".menubar-close-btn")
const panels = document.querySelector(".menubar-list-item-container")

const opens = () => {
    panels.classList.add("live")
}
const closes = () => {
    panels.classList.remove("live")
}


const slider = document.querySelector(".shop-icon-scroll");
const scrollContent = document.querySelector(".shop-icon-items");

let isDragging = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
  isDragging = true;
  slider.classList.add("grabbing");
  startX = e.pageX;
  scrollLeft = scrollContent.scrollLeft;
});

slider.addEventListener("mouseup", () => {
  isDragging = false;
  slider.classList.remove("grabbing");
});

slider.addEventListener("mouseleave", () => {
  isDragging = false;
  slider.classList.remove("grabbing");
});

slider.addEventListener("mousemove", (e) => {
  if (!isDragging) return;
  e.preventDefault();
  const x = e.pageX;
  const walk = (x - startX) * 1.5;
  scrollContent.scrollLeft = scrollLeft - walk;
});

fetch('json/shoes.json')
.then(response => response.json())
.then(data => {
  const ul = document.querySelector('.earth-tone-ul');
  data.earthtones.forEach(product => {
    const li = document.createElement('li');
    li.className = 'earth-tone-li';

    li.innerHTML = `
                <li class="earth-tone-li">
                <div class="earth-tone-shoe-photo">
                        <img src="${product.img}" class="earth-tone-img">
                    </div>
                    <div class="earth-tone-text">
                        <div class="earth-tone-field-text">
                            <h3 class="earth-tone-field-text-h3">${product.name}</h3>
                            <h5 class="earth-tone-field-text-h5">${product.type}</h5>
                        </div>
                        <div class="earth-tone-text-price">
                            <h3 class="earth-tone-text-price-h3">MRP : ₹ ${product.price}</h3>
                        </div>
                    </div>
                    </li>
                    `;
                    ul.appendChild(li);
  })
})
.catch(err => console.error('failed to load JSON:', err));

const ul = document.querySelector('.earth-tone-ul');
const prev = document.querySelector('.earth-tone-prev-btn');
const next = document.querySelector('.earth-tone-next-btn');

function getScrollAmount() {
  const first = ul.querySelector('.earth-tone-li');
  return first
    ? first.offsetWidth + parseInt(getComputedStyle(first).marginRight)
    : ul.clientWidth;
}

prev.addEventListener('click', () => {
  ul.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
});

next.addEventListener('click', () => {
  ul.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
});

const slots = document.querySelectorAll('.resource-slot');

slots.forEach(slot => {
  const arrow = slot.querySelector('.resource-arrow');
  const store = slot.querySelector('.store');
  const svg = arrow.querySelector('svg');

  arrow.addEventListener('click', () => {
    const isOpen = store.classList.contains('slot');

    document.querySelectorAll('.resource-slot .store').forEach(s => s.classList.remove('slot'));
    document.querySelectorAll('.resource-arrow svg').forEach(a => a.style.transform = 'rotate(0deg)');

    if (!isOpen) {
      store.classList.add('slot');
      svg.style.transform = 'rotate(180deg)';
    }
  });
});


document.addEventListener('DOMContentLoaded', function () {
    const guidesText = document.querySelector('.guides-text');
    const dropdown = document.querySelector('.guide-nike-air');
    const arrow = document.querySelector('.guides-arrow svg');
    const guideLabel = document.querySelector('.guides-p');

    guidesText.addEventListener('click', function () {
    
      dropdown.classList.toggle('air');

      arrow.classList.toggle('rotated');

      guideLabel.classList.toggle('changer');
    });
});


document.querySelectorAll('.nike-header-categories-down').forEach(wrapper => {
  const button = wrapper.querySelector('.nike-header-categories-btn');
  const dropdown = wrapper.querySelector('.drop-down-content');

  button.addEventListener('mouseenter', () => {
    dropdown.classList.add("visible");
  });

  button.addEventListener('mouseleave', () => {
    setTimeout(() => {
      if (!dropdown.matches(':hover') && !button.matches(':hover')) {
        dropdown.classList.remove('visible');
      }
    }, 100);
  });

  dropdown.addEventListener('mouseleave', () => {
    dropdown.classList.remove('visible');
  });

  dropdown.addEventListener('mouseenter', () => {
    dropdown.classList.add('visible');
  });
});


const sportUl = document.querySelector('.sport-ul');
const sportPrev = document.querySelector('.sport-prev-btn');
const sportNext = document.querySelector('.sport-next-btn');

function getScrollAmount() {
  const first = sportUl.querySelector('.sport-li');
  return first
    ? first.offsetWidth + parseInt(getComputedStyle(first).marginRight)
    : sportUl.clientWidth;
}


sportPrev.addEventListener('click', () => {
  sportUl.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
});

sportNext.addEventListener('click', () => {
  sportUl.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
});

