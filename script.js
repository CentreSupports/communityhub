  const navbar = document.querySelector('.navbar');

  function handleScroll() {
    if (window.pageYOffset > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll);
  
  const searchBar = document.querySelector('.search-bar');
const searchIcon = searchBar.querySelector('.search-icon');
const searchInput = searchBar.querySelector('input');

// Toggle search bar when clicking the icon
searchIcon.addEventListener('click', (e) => {
  searchBar.classList.toggle('active');
  if (searchBar.classList.contains('active')) {
    searchInput.focus();
  }
  e.stopPropagation(); // Prevent click from bubbling up to document
});

// Close search bar if click is outside
document.addEventListener('click', (e) => {
  if (!searchBar.contains(e.target)) {
    searchBar.classList.remove('active');
  }
});

const savedPanel = document.getElementById("savedPanel");
const pinButton = document.getElementById("pinButton");
const closeSaved = document.getElementById("closeSaved");

pinButton.addEventListener("click", e=>{
  e.preventDefault();
  savedPanel.style.display = "block";
});

closeSaved.addEventListener("click", ()=>{
  savedPanel.style.display = "none";
});

function loadSaved(){

  const savedItems = document.getElementById("savedItems");
  const resources = JSON.parse(localStorage.getItem("pinnedItems")) || [];

  savedItems.innerHTML = "";

  resources.forEach((r,index) => {

    const div = document.createElement("div");
    div.className = "saved-resource";

    div.innerHTML = `
      <a href="${r.url}" target="_blank">${r.title}</a>
      <button class="delete-pin" data-index="${index}">✕</button>
    `;

    savedItems.appendChild(div);

  });
}

document.addEventListener("click", function(e){

  if(e.target.classList.contains("delete-pin")){

    let pins = JSON.parse(localStorage.getItem("pinnedItems")) || [];
    pins.splice(e.target.dataset.index,1);

    localStorage.setItem("pinnedItems", JSON.stringify(pins));

    loadSaved();

  }

});

document.querySelectorAll(".pin-item").forEach(btn=>{

  btn.addEventListener("click", ()=>{

    const title = btn.dataset.title;
    const url = btn.dataset.url;

    let pins = JSON.parse(localStorage.getItem("pinnedItems")) || [];

    const exists = pins.some(p => p.url === url);

    if(!exists){
      pins.push({title,url});
      btn.classList.add("pinned");
    }

    localStorage.setItem("pinnedItems", JSON.stringify(pins));

    loadSaved();

  });

});

loadSaved();
