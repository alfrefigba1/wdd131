// Footer Information
const year = document.querySelector("#currentyear");
year.textContent = new Date().getFullYear();

document.querySelector("#lastModified").textContent =
`Last Modified: ${document.lastModified}`;

// Hamburger Menu
const menuButton = document.querySelector("#menu-btn");
const navigation = document.querySelector("nav");

menuButton.addEventListener("click", () => {
    navigation.classList.toggle("open");

    if (navigation.classList.contains("open")) {
        menuButton.textContent = "✖";
    } else {
        menuButton.textContent = "☰";
    }
});

// Highlight Active Navigation Menu
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
            item.removeAttribute("aria-current");
        });

        link.classList.add("active");
        link.setAttribute("aria-current", "page");
    });
});

const temples = [
  {
    templeName: "Aba Nigeria",
    location: "Aba, Nigeria",
    dedicated: "2005, August, 7",
    area: 11500,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/aba-nigeria/400x250/aba-nigeria-temple-lds-273999-wallpaper.jpg"
  },
  {
    templeName: "Manti Utah",
    location: "Manti, Utah, United States",
    dedicated: "1888, May, 21",
    area: 74792,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/manti-utah/400x250/manti-temple-768192-wallpaper.jpg"
  },
  {
    templeName: "Payson Utah",
    location: "Payson, Utah, United States",
    dedicated: "2015, June, 7",
    area: 96630,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/payson-utah/400x225/payson-utah-temple-exterior-1416671-wallpaper.jpg"
  },
  {
    templeName: "Yigo Guam",
    location: "Yigo, Guam",
    dedicated: "2020, May, 2",
    area: 6861,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/yigo-guam/400x250/yigo_guam_temple_2.jpg"
  },
  {
    templeName: "Washington D.C.",
    location: "Kensington, Maryland, United States",
    dedicated: "1974, November, 19",
    area: 156558,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/washington-dc/400x250/washington_dc_temple-exterior-2.jpeg"
  },
  {
    templeName: "Lima Perú",
    location: "Lima, Perú",
    dedicated: "1986, January, 10",
    area: 9600,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/lima-peru/400x250/lima-peru-temple-evening-1075606-wallpaper.jpg"
  },
  {
    templeName: "Mexico City Mexico",
    location: "Mexico City, Mexico",
    dedicated: "1983, December, 2",
    area: 116642,
    imageUrl:
    "https://content.churchofjesuschrist.org/templesldsorg/bc/Temples/photo-galleries/mexico-city-mexico/400x250/mexico-city-temple-exterior-1518361-wallpaper.jpg"
  },
    // Add more temple objects here...
  {
    templeName: "Accra Ghana",
    location: "North Ridge Accra, Ghana",
    dedicated: "2004, January, 11",
    area: 17500,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/accra-ghana-temple/accra-ghana-temple-13760-main.jpg"
  },
  {
    templeName: "Idaho Falls Idaho",
    location: "Idaho, United States",
    dedicated: "1945, September, 23-25",
    area: 85624,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/idaho-falls-idaho-temple/idaho-falls-idaho-temple-73404-main.jpg"
  },
  {
    templeName: "Abidjan Ivory Coast",
    location: "Cocody Abidjan, Ivory Coast",
    dedicated: "2025, May, 25",
    area: 17362,
    imageUrl:
    "https://churchofjesuschristtemples.org/assets/img/temples/abidjan-ivory-coast-temple/abidjan-ivory-coast-temple-58993-main.jpg"
  },
];

const templeContainer = document.querySelector("#temple-container");

function displayTemples(templeList) {
    templeContainer.innerHTML = "";
    templeList.forEach((temple) => {
       const card = document.createElement("figure");

        card.innerHTML = `
            <h2>${temple.templeName}</h2>

            <p><strong>Location:</strong> ${temple.location}</p>

            <p><strong>Dedicated:</strong> ${temple.dedicated}</p>

            <p><strong>Area:</strong> ${temple.area} sq ft</p>

            <img 
                src="${temple.imageUrl}" 
                alt="${temple.templeName}"
                loading="lazy"
            >
        `;

        templeContainer.appendChild(card);

    });

} 
displayTemples(temples);

// Home navigation
document.querySelector("#home").addEventListener("click", (event) => {
    event.preventDefault();
    displayTemples(temples);
});

function filterOld() {
    const oldTemples = temples.filter((temple) => {
        const year = Number(temple.dedicated.split(",")[0]);
        return year < 1900;
    });
    displayTemples(oldTemples);
}

// Old navigation
document.querySelector("#old").addEventListener("click", (event) => {
    event.preventDefault();
    filterOld();
});

function filterNew() {
    const newTemples = temples.filter((temple) => {
        const year = Number(temple.dedicated.split(",")[0]);
        return year > 2000;
    });
    displayTemples(newTemples);
}

// New navigation
document.querySelector("#new").addEventListener("click", (event) => {
    event.preventDefault();
    filterNew();
});

function filterLarge() {
    const largeTemples = temples.filter((temple) => {
        return temple.area > 90000;
    });
    displayTemples(largeTemples);
}

// Large navigation
document.querySelector("#large").addEventListener("click", (event) => {
    event.preventDefault();
    filterLarge();
});

function filterSmall() {
    const smallTemples = temples.filter((temple) => {
        return temple.area < 10000;
    });

    displayTemples(smallTemples);
}

// Small navigation
document.querySelector("#small").addEventListener("click", (event) => {
    event.preventDefault();
    filterSmall();
});