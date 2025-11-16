// Variable to track current theme (false = Light, true = Dark)
let isDark = false;

// Function triggered when user clicks button
function toggleTheme() {

    // Accessing HTML elements using DOM
    const page = document.getElementById("page");
    const heading = document.getElementById("heading");
    const text = document.getElementById("text");
    const modeText = document.getElementById("modeText");

    // If currently LIGHT → switch to DARK
    if (!isDark) {
        page.style.backgroundColor = "black"; // Dark background
        page.style.color = "white";           // Light text
        heading.style.fontFamily = "Courier New"; // Change heading font
        text.style.fontFamily = "Courier New";    // Change paragraph font
        modeText.innerHTML = "Current Mode: Dark Mode"; // Update mode text

        isDark = true;  // Set theme status to DARK

    } 
    // If currently DARK → switch to LIGHT
    else {
        page.style.backgroundColor = "white"; // Light background
        page.style.color = "black";           // Dark text
        heading.style.fontFamily = "Arial";   // Default font
        text.style.fontFamily = "Arial";      // Default font
        modeText.innerHTML = "Current Mode: Light Mode"; // Update mode text
        
        isDark = false; // Set theme status to LIGHT
    }
}
