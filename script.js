let diseases = []; // This will hold the diseases data from the JSON file

// Fetch the diseases from the JSON file and display them on the page
document.addEventListener('DOMContentLoaded', function () {
    fetch('diseases.json')
        .then(response => response.json())
        .then(data => {
            diseases = data; // Store the fetched diseases data
            displayDiseases(diseases); // Display the full list of diseases
        })
        .catch(error => {
            console.error('Error loading diseases list:', error);
        });

    // Attach an event listener to the search button
    document.getElementById('search-button').addEventListener('click', function () {
        search();
    });
});

// Function to display the diseases on the page
function displayDiseases(diseasesList) {
    const diseaseListElement = document.getElementById('disease-list');
    diseaseListElement.innerHTML = ''; // Clear the list before adding new items

    diseasesList.forEach(disease => {
        const listItem = document.createElement('li');
        const link = document.createElement('a');
        link.href = disease.link;
        link.textContent = disease.name;
        listItem.appendChild(link);
        diseaseListElement.appendChild(listItem);
    });
}

// Function to search and filter diseases based on user input
function search() {
    const query = document.getElementById('search-bar').value.toLowerCase();
    const filteredDiseases = diseases.filter(disease => 
        disease.name.toLowerCase().includes(query)
    );

    // Display only the diseases that match the search query
    displayDiseases(filteredDiseases);
}
