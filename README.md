# Pokémon Search Web Application

## Project Description
This is a responsive web application that allows users to search for Pokémon by name or ID and view detailed information about them. 
The app fetches live data from the [PokéAPI](https://pokeapi.co) and displays it in a clean, interactive, and responsive card layout. 
Users can see key stats like height, weight, base experience, types, and three different images of the Pokémon (front, back, shiny).


## Technologies Used
- **HTML** – For the structure of the webpage.
- **JavaScript** – For asynchronous API requests, DOM manipulation, and event handling.
- **Tailwind CSS** – For responsive design and styling using utility classes.
- **PokéAPI** – Public REST API providing Pokémon data in JSON format.

---

## Features
- Search for Pokémon by name or ID.
- Displays **three images** of the Pokémon (front, back, shiny).
- Shows key Pokémon data:
  - Name (capitalized)
  - ID (# formatted)
  - Height (in meters)
  - Weight (in kilograms)
  - Base Experience
  - Types (dynamically rendered)
- Loading indicator while fetching data.
- Button is disabled while the API request is in progress.
- Proper error handling for Pokémon not found (404) or network issues.
- Fully responsive layout for different screen sizes
