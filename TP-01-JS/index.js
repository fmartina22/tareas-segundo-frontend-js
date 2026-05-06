// VARIABLES Y BLOQUES
const TOKEN = "ROGCvybHfeZYlToEekYrMMwHqMFpJwvFOZGdgLNQ";
const albumsContainer = document.getElementById('albumsContainer');
const buscarBtn = document.getElementById('buscarBtn');
const busquedaInput = document.getElementById('busquedaInput');
const homeBtn = document.getElementById('homeBtn');
const favsBtn = document.getElementById('favsBtn');

// LOCALSTORAGE
let favoritos = JSON.parse(localStorage.getItem('misFavoritos')) || [];

// --- FUNCIONES DE LÓGICA ---s

// FETCH (Obtener datos de la API)
function buscarAlbumes() {
    const query = busquedaInput.value;
    if (query === "") return alert("Escribe algo para buscar");

    const url = `https://api.discogs.com/database/search?q=${query}&type=release&token=${TOKEN}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            //DOM (Limpiar contenedor para la "navegación")
            albumsContainer.innerHTML = "";
            renderLista(data.results);
        })
        .catch(error => console.error("Error en la API:", error));
}

//FUNCIONES DE RENDERIZADO

// 2. BUCLES (Recorrer resultados)
function renderLista(lista) {
    for (let i = 0; i < lista.length; i++) {
        renderTarjeta(lista[i]);
    }
}

function renderTarjeta(album) {
    // 4. DOM (Crear elementos)
    const card = document.createElement('div');
    card.className = "bg-white p-4 rounded-lg shadow-md flex flex-col items-center text-center";

    card.innerHTML = `
        <img src="${album.cover_image}" class="w-full h-40 object-cover rounded-md mb-2" alt="Portada">
        <h3 class="font-bold text-sm text-gray-800 h-10 overflow-hidden">${album.title}</h3>
        <p class="text-xs text-gray-500 mb-2">${album.year || 'S/D'}</p>
        <button id="fav-${album.id}" class="mt-auto bg-yellow-500 text-white px-3 py-1 rounded-full text-xs hover:bg-yellow-600">
            ⭐ Agregar a Favoritos
        </button>
    `;

    albumsContainer.appendChild(card);

    // 4. EVENTOS 
    const btnFav = card.querySelector(`#fav-${album.id}`);
    btnFav.addEventListener('click', () => {
        agregarAFavoritos(album);
    });
}

// --- GESTIÓN DE FAVORITOS ---

function agregarAFavoritos(album) {
    // 3. CONDICIONALES (Evitar duplicados)
    let existe = false;
    for (let i = 0; i < favoritos.length; i++) {
        if (favoritos[i].id === album.id) {
            existe = true;
        }
    }

    if (!existe) {
        favoritos.push({
            id: album.id,
            title: album.title,
            cover_image: album.cover_image
        });
        localStorage.setItem('misFavoritos', JSON.stringify(favoritos));
        alert("¡Añadido a favoritos!");
    } else {
        alert("Ya está en tu lista");
    }
}

function mostrarFavoritos() {
    // 4. DOM (Simular navegación limpiando el contenedor)
    albumsContainer.innerHTML = "<h2 class='col-span-full text-2xl font-bold text-white mb-4'>Mis Favoritos</h2>";
    
    if (favoritos.length === 0) {
        albumsContainer.innerHTML += "<p class='text-white'>No tienes favoritos aún.</p>";
    } else {
        renderLista(favoritos);
    }
}

// --- 4. EVENTOS GLOBALES ---

buscarBtn.addEventListener('click', buscarAlbumes);

// Permitir buscar al presionar "Enter"
busquedaInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') buscarAlbumes();
});

homeBtn.addEventListener('click', () => {
    albumsContainer.innerHTML = "";
    busquedaInput.value = "";
});

favsBtn.addEventListener('click', mostrarFavoritos);