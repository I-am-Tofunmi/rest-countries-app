const container = document.querySelector('.container');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const searchInput = document.getElementById('search');

async function fetchCountries() {
    loading.style.display = 'block';
    error.style.display = ' '

    try{
        const response = await fetch('https://restcountries.com/v3.1/all');
        const data = await response.json();
        loading.style.display = 'none';
        displayCountries(data);
    } catch (err) {
        loading.style.display = 'none';
        error.style.display = 'block';
        error.textContent = 'Failed to load countries. Please try again later.'
    }