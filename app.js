const container = document.getElementById('content')
const loading = document.getElementById('loading-message')
const errorDiv = document.getElementById('error')
const searchInput = document.getElementById('search')
const regionButtons = document.querySelectorAll('.region-button button')

let allCountries = []

async function fetchCountries() {
    loading.style.display = 'block'
    container.innerHTML = ''
    
    try {
        const response = await fetch('https://restcountries.com/v3.1/all?fields=name,flags,population,region,capital')
        const data = await response.json()
        loading.style.display = 'none'
        allCountries = data
        displayCountries(data)
    } catch (err) {
        loading.style.display = 'none'
        errorDiv.style.display = 'block'
    }
}

function displayCountries(countries) {
    container.innerHTML = ''
    countries.forEach(country => {
        const card = document.createElement('div')
        card.classList.add('card')
        card.innerHTML = `
            <img src="${country.flags.png}" alt="${country.name.common}">
            <h3>${country.name.common}</h3>
            <p>Population: ${country.population.toLocaleString()}</p>
            <p>Region: ${country.region}</p>
            <p>Capital: ${country.capital ? country.capital[0] : 'N/A'}</p>
        `
        container.appendChild(card)
    })
}

searchInput.addEventListener('input', () => {
    const searchTerm = searchInput.value.toLowerCase()
    const filtered = allCountries.filter(country =>
        country.name.common.toLowerCase().includes(searchTerm)
    )
    displayCountries(filtered)
})

regionButtons.forEach(button => {
    button.addEventListener('click', () => {
        const region = button.getAttribute('data-region')
        const filtered = allCountries.filter(country => 
            country.region === region
        )
        displayCountries(filtered)
    })
})

fetchCountries()