const container = document.getElementById('content')
const loading = document.getElementById('loading-message')
const errorDiv = document.getElementById('error')

async function fetchCountries() {
    loading.style.display = 'block'
    container.innerHTML = ''
    
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json()
        loading.style.display = 'none'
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
        card.innerHTML = `<h3>${country.name}</h3>`
        container.appendChild(card)
    })
}

fetchCountries()