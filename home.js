const track = document.getElementById('storyTrack');
const items = document.querySelectorAll('.story-item');
const itemWidth = 130; // 120px + 2×margin
let index = 0;

document.querySelector('.nav.right').addEventListener('click', () => {
    if (index < items.length - 6) {
        index++;
    } else {
        index = 0; // Wrap around
    }
    updateCarousel();
});

document.querySelector('.nav.left').addEventListener('click', () => {
    if (index > 0) {
        index--;
    } else {
        index = items.length - 6; // Wrap to end
    }
    updateCarousel();
});

function updateCarousel() {
    const offset = index * itemWidth;
    track.style.transform = `translateX(-${offset}px)`;
}

let isSearchOpen = false;

const searchBtn = document.getElementById('opensearch');
const searchModal = document.getElementById('searchModal');
const menu = document.querySelector('.menu');
const logoImg = document.getElementById('instalogo');

// When search icon is clicked
searchBtn.addEventListener('click', function (e) {
    e.preventDefault();

    if (!isSearchOpen) {
        // Open modal
        searchModal.classList.remove('hidden');

        // Replace image logo with SVG
        if (logoImg) {
            const parent = logoImg.parentNode;
            logoImg.remove();

            const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
            svg.setAttribute("xmlns", "http://www.w3.org/2000/svg");
            svg.setAttribute("viewBox", "0 0 512 512");
            svg.setAttribute("width", "32");
            svg.setAttribute("height", "32");
            svg.id = "instaSVG";
            svg.innerHTML = `
                <path d="M349.33 69.33H162.67C107.52 69.33 64 112.85 64 168v176c0 55.15 43.52 98.67 98.67 98.67h186.66C404.48 442.67 448 399.15 448 344V168c0-55.15-43.52-98.67-98.67-98.67zM256 165.33A90.67 90.67 0 1 1 165.33 256 90.67 90.67 0 0 1 256 165.33zm106.67-32a21.33 21.33 0 1 1-21.34 21.34 21.33 21.33 0 0 1 21.34-21.34zM256 192a64 64 0 1 0 64 64 64 64 0 0 0-64-64z"/>
            `;
            parent.prepend(svg);
        }

        isSearchOpen = true;
    } else {
        // Second click closes modal & resets
        closeSearchView();
    }
});

// Helper to close search view
function closeSearchView() {
    searchModal.classList.add('hidden');

    const svg = document.getElementById('instaSVG');
    if (svg) {
        const parent = svg.parentNode;
        svg.remove();

        const img = document.createElement("img");
        img.src = "insta_font.png";
        img.alt = "logo";
        img.id = "instalogo";
        img.style.cursor = "pointer";
        parent.prepend(img);
    }

    isSearchOpen = false;
}

// Click outside of sidebar closes search modal
document.addEventListener('click', function (e) {
    if (!isSearchOpen) return;

    const clickedInsideMenu = menu.contains(e.target);
    const clickedSearchBtn = searchBtn.contains(e.target);

    if (!clickedInsideMenu && !clickedSearchBtn) {
        closeSearchView();
    }
});
