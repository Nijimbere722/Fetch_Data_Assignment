// ===== DOM SELECTION =====
const input = document.querySelector("#pokemonInput");
const button = document.querySelector("#searchBtn");
const card = document.querySelector("#pokemonCard");
const loading = document.querySelector("#loading");

// ===== EVENT LISTENER =====
button.addEventListener("click", fetchPokemon);

// ===== FETCH FUNCTION =====
async function fetchPokemon() {
  const pokemonName = input.value.toLowerCase().trim();
  if (!pokemonName) return;

  // Clear previous result
  card.innerHTML = "";

  // Show loading and disable button
  loading.classList.remove("hidden");
  button.disabled = true;

  try {
    const response = await fetch(
      `https://pokeapi.co/api/v2/pokemon/${pokemonName}`
    );

    // Handle 404 error
    if (!response.ok) {
      throw new Error("Pokémon not found");
    }

    const data = await response.json();

    displayPokemon(data);

  } catch (error) {
    card.innerHTML = `
      <p class="text-red-500 text-center font-semibold">
        ${error.message}
      </p>
    `;
  } finally {
    // Hide loading and enable button again
    loading.classList.add("hidden");
    button.disabled = false;
  }
}

// ===== DISPLAY FUNCTION =====
function displayPokemon(data) {

  // ===== DESTRUCTURING =====
  const { id, name, height, weight, base_experience, types, sprites } = data;

  const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
  const formattedId = `#${id.toString().padStart(3, "0")}`;
  const heightMeters = height / 10;
  const weightKg = weight / 10;

  // ===== MAP TYPES =====
  const typesHTML = types
    .map(type => `
      <span class="px-2 py-1 bg-indigo-200 rounded-full text-sm">
        ${type.type.name}
      </span>
    `)
    .join(" ");

  // ===== DOM MANIPULATION =====
  card.innerHTML = `
    <div class="text-center space-y-3">

      <!-- Display 3 Pokémon images -->
      <div class="flex justify-center gap-4">
        <img src="${sprites.front_default}" alt="${capitalizedName}" class="w-24 h-24" />
        <img src="${sprites.back_default}" alt="${capitalizedName}" class="w-24 h-24" />
        <img src="${sprites.front_shiny}" alt="${capitalizedName}" class="w-24 h-24" />
      </div>

      <h2 class="text-2xl font-bold">
        ${capitalizedName} ${formattedId}
      </h2>

      <p><strong>Height:</strong> ${heightMeters} m</p>
      <p><strong>Weight:</strong> ${weightKg} kg</p>
      <p><strong>Base Experience:</strong> ${base_experience}</p>

      <div class="flex justify-center gap-2 flex-wrap">
        ${typesHTML}
      </div>

    </div>
  `;
}