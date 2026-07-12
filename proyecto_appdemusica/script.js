// ==========================================================================
//  (Canciones y Artistas)
// ==========================================================================
const cancionesData = [
    { id: "t1", title: "Caile", artist: "Luar La L", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t2", title: "No te quieren conmigo", artist: "Luar La L", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t3", title: "Un coco", artist: "Bad bunny", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t4", title: "KLOUFRENS", artist: "bad bunny", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t5", title: "Aqui seremos dos", artist: "Corina Smith", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t6", title: "Demoniaca angelical", artist: "Luar La L", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t7", title: "VIP", artist: "corina smith", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t8", title: "Reina", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t9", title: "111", artist: "Yan block", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    { id: "t10", title: "Sigo Invicto", artist: "Luar La L", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27349b1ca2ec4a876a382c7104e" },
    
    { id: "t11", title: "Jet Privado", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t12", title: "De Alta", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t13", title: "Señales", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t14", title: "Uva", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t15", title: "Check", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t16", title: "Baby", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t17", title: "Screenshot", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t18", title: "Dior", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t19", title: "París", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },
    { id: "t20", title: "VIP", artist: "Roa", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27346f04772186c5f7e6ca99d55" },

    { id: "t21", title: "Amandita", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t22", title: "BEBE REMIX", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t23", title: "Paola", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t24", title: "En Su Nota", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t25", title: "Desorientao", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t26", title: "Baby Schai", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t27", title: "Los Dueños de la Calle", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t28", title: "Rápido", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t29", title: "Booty Call", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" },
    { id: "t30", title: "Instinto", artist: "Omar Courtz", img: "img/loguito.jpg", cover: "https://i.scdn.co/image/ab67616d0000b27389819ee1b829da24828f731c" }
];

const artistasData = {
    "Luar La L": {
        bio: "Luar La L (Raúl Armando del Valle Granados) es un exponente de la música urbana nacido en Puerto Rico, conocido por su potente lírica callejera y su dominio del subgénero Trap.",
        carrera: "Saltó a la fama internacional masiva tras su colaboración con Bad Bunny en el exitoso tema '100 Millones'. Desde entonces ha consolidado una base de fanáticos leales gracias a su serie de álbumes y mixtapes independientes llenos de crudeza, rimas explícitas y ritmos pesados de Trap."
    },
    "Roa": {
        bio: "Roa es una de las promesas emergentes más destacadas del movimiento urbano caribeño, mezclando reggaetón moderno con vibras alternativas.",
        carrera: "Ha ganado gran reconocimiento en plataformas digitales gracias a su estilo fresco y colaboraciones estratégicas que lo posicionan como un artista clave en la nueva ola del reggaetón romántico y de discoteca."
    },
    "Omar Courtz": {
        bio: "Omar Courtz (Joshua Omar Medina) es un cantante y compositor puertorriqueño que está redefiniendo las melodías del reggaetón y el trap moderno con su tono de voz característico.",
        carrera: "Apadrinado por grandes figuras de la industria, ha lanzado hits globales como 'Amandita' y 'BEBE REMIX'. Su versatilidad para saltar del perreo intenso a canciones rítmicas sensuales lo han convertido en el colaborador favorito de la escena actual."
    },
    "Yan Block": { bio: "Artista destacado del movimiento under boricua.", carrera: "Conocido por colaboraciones icónicas en el trap de la nueva cepa." },
    "Bad Bunny": { bio: "El máximo exponente de la música latina a nivel mundial.", carrera: "Ganador de múltiples Grammys, rompiendo récords históricos de streaming en todo el planeta." },
    "Rawayana": { bio: "Banda venezolana de trippy pop y reggae.", carrera: "Reconocidos internacionalmente por fusionar géneros caribeños con humor y genialidad musical." },
    "Feid": { bio: "Ícono colombiano del reggaetón (Ferxxo).", carrera: "Creador de una marca visual verde y una jerga que conquistó las listas mundiales." },
    "Rauw Alejandro": { bio: "El rey del baile y el reggaetón pop moderno.", carrera: "Famoso por sus álbumes conceptuales como Afrodisíaco y Vice Versa." },
    "Eladio Carrión": { bio: "El pilar del trap en español.", carrera: "Famoso por sus barras complejas, shows masivos y las icónicas sesiones '3 Matrix'." },
    "Micro TDH": { bio: "Cantautor venezolano de rap, R&B y reggaetón.", carrera: "Famoso mundialmente por su sensibilidad acústica y éxitos globales como 'Te Vi'." },
    "Corina Smith": { bio: "Cantante y actriz venezolana, reina del pop urbano y R&B en español.", carrera: "Aclamada críticamente por su álbum 'Triste pero Pretty', dominando los charts románticos y melancólicos." }
};

// ==========================================================================
// ESTADOS DE LA APLICACIÓN
// ==========================================================================
let cancionActual = cancionesData[0];
let favoritos = [];

// ==========================================================================
// SELECCIÓN DE ELEMENTOS DEL DOM
// ==========================================================================
const mainPlaylistContainer = document.getElementById("main-playlist-container");
const favoritesPlaylistContainer = document.getElementById("favorites-playlist-container");
const searchResultsContainer = document.getElementById("search-results-container");

const playerCover = document.getElementById("current-cover");
const playerTitle = document.getElementById("current-title");
const playerArtist = document.getElementById("current-artist");
const favButton = document.getElementById("player-fav-btn");

const searchInput = document.getElementById("search-input");
const searchButton = document.getElementById("search-btn");

const artistBioModal = document.getElementById("artist-bio-modal");
const bioArtistName = document.getElementById("bio-artist-name");
const bioText = document.getElementById("bio-text");
const careerText = document.getElementById("career-text");
const closeBioBtn = document.getElementById("close-bio-btn");

// ==========================================================================
// FUNCIONES DE RENDERIZADO
// ==========================================================================

// Renderiza listas de canciones genéricas
function renderPlaylist(canciones, contenedor) {
    contenedor.innerHTML = "";
    if (canciones.length === 0) {
        contenedor.innerHTML = `<p style="padding:1rem; color:var(--text-pink-muted); font-size:0.85rem;">No hay canciones aquí.</p>`;
        return;
    }
    
    canciones.forEach(track => {
        const row = document.createElement("div");
        row.className = `track-row ${cancionActual.id === track.id ? 'active-track' : ''}`;
        row.innerHTML = `
            <img src="${track.img}" alt="${track.title}">
            <div>
                <h4>${track.title}</h4>
                <p>${track.artist}</p>
            </div>
        `;
        row.addEventListener("click", () => {
            seleccionarCancion(track);
        });
        contenedor.appendChild(row);
    });
}

// Seleccionar y cargar una canción en el reproductor principal
function seleccionarCancion(track) {
    cancionActual = track;
    
    // Actualizar visuales del reproductor
    playerCover.src = track.cover;
    playerTitle.textContent = track.title;
    playerArtist.textContent = track.artist;
    
    // Cambiar estado visual del corazón de favoritos
    if (favoritos.some(f => f.id === track.id)) {
        favButton.textContent = "💖";
        favButton.classList.add("is-fav");
    } else {
        favButton.textContent = "🤍";
        favButton.classList.remove("is-fav");
    }
    
    // Refrescar todas las listas para marcar la fila activa en rosa
    renderPlaylist(cancionesData, mainPlaylistContainer);
    renderPlaylist(favoritos, favoritesPlaylistContainer);
    ejecutarBusqueda(); 
}

// Alternar el estado de favoritos
function toggleFavorito() {
    const index = favoritos.findIndex(f => f.id === cancionActual.id);
    if (index === -1) {
        // No está, lo agregamos
        favoritos.push(cancionActual);
        favButton.textContent = "💖";
        favButton.classList.add("is-fav");
    } else {
        // Ya está, lo removemos
        favoritos.splice(index, 1);
        favButton.textContent = "🤍";
        favButton.classList.remove("is-fav");
    }
    // Re-renderizar la sección de favoritos para que aparezca/desaparezca instantáneamente
    renderPlaylist(favoritos, favoritesPlaylistContainer);
}

// Filtrar canciones en el buscador en tiempo real
function ejecutarBusqueda() {
    const termino = searchInput.value.toLowerCase().trim();
    if (termino === "") {
        searchResultsContainer.innerHTML = `<p style="padding:1rem; color:var(--text-pink-muted); font-size:0.85rem;">Escribe algo en el buscador superior.</p>`;
        return;
    }
    
    const filtradas = cancionesData.filter(track => 
        track.title.toLowerCase().includes(termino) || 
        track.artist.toLowerCase().includes(termino)
    );
    
    renderPlaylist(filtradas, searchResultsContainer);
}

// Mostrar biografía de artistas
function abrirBiografia(nombreArtista) {
    const data = artistasData[nombreArtista] || {
        bio: "Biografía no disponible por el momento.",
        carrera: "Información de carrera musical en desarrollo."
    };
    
    bioArtistName.textContent = nombreArtista;
    bioText.textContent = data.bio;
    careerText.textContent = data.carrera;
    
    artistBioModal.classList.add("show-modal");
}

// ==========================================================================
// ASIGNACIÓN DE EVENTOS (LISTENERS)
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    // Inicializar listas
    renderPlaylist(cancionesData, mainPlaylistContainer);
    renderPlaylist(favoritos, favoritesPlaylistContainer);
    seleccionarCancion(cancionesData[0]); // Cargar primera por defecto

    // Evento del botón de Corazón (Favoritos)
    favButton.addEventListener("click", toggleFavorito);

    // Eventos del buscador
    searchButton.addEventListener("click", ejecutarBusqueda);
    searchInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") ejecutarBusqueda();
    });

    // Eventos para las tarjetas de Artistas Sugeridos
    document.querySelectorAll(".artist-card").forEach(card => {
        card.addEventListener("click", () => {
            const artistName = card.getAttribute("data-artist");
            abrirBiografia(artistName);
        });
    });

    // Cerrar Modal de Biografía
    closeBioBtn.addEventListener("click", () => {
        artistBioModal.classList.remove("show-modal");
    });
});

botonPlay.addEventListener('click', () => {

    if (botonPlay.innerText === '⏸') {
        botonPlay.innerText = '▶';
    } else {
        botonPlay.innerText = '⏸';
    }
});