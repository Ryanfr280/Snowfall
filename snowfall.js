const snowflakeSymbols = ['❄', '✦', '✧', '✺', '✶', '❅'];
const colorVariations = ['lime', 'red', 'cyan', 'yellow'];

let snowfallSpeed = 100; // Frequency of snowflake creation (in milliseconds)
let fallDurationRange = { min: 5, max: 10 }; // Fall speed (in seconds)
let snowSizeRange = { min: 1, max: 12 }; // Font size of snowflakes (in px) **must be integer**
let variationChance = 15 // Percentage (amount per 100 snowflakes)

// Function to create a snowflake element
function getSnowSize() {
    return Math.floor(Math.random() * (snowSizeRange.max - snowSizeRange.min + 1)) + snowSizeRange.min;
}

function createSnowflake() {
    const snowflake = document.createElement('div');
    snowflake.classList.add('snowflake');

    // Randomly decide which symbol to use for the snowflake
    const randomSymbol = snowflakeSymbols[Math.floor(Math.random() * snowflakeSymbols.length)];
    const variation = Math.random() < (variationChance / 100);
    snowflake.innerHTML = randomSymbol;
    snowflake.style.fontSize = getSnowSize() + 'px'; // Random font size between 10px and 20px
    snowflake.style.color = 'white'; // Snowflake color
    snowflake.style.opacity = 0.8; // Slight opacity for a soft effect
    snowflake.style.zIndex = snowflake.style.fontSize.replace('px', '');

    if (variation) {
        randomColor = colorVariations[Math.floor(Math.random() * colorVariations.length)];
        snowflake.style.color = randomColor;
        console.log(randomColor);
    } else { console.log("null") };

    // Set a random horizontal position for the snowflake
    const position = Math.random() * window.innerWidth + 'px';
    const fallDuration = Math.random() * (fallDurationRange.max - fallDurationRange.min) + fallDurationRange.min;

    snowflake.style.left = position; // Set snowflake horizontal position
    snowflake.style.animationDuration = fallDuration + 's'; // Set fall speed

    // Append the snowflake to the body
    document.body.appendChild(snowflake);

    // Remove the snowflake after it has fallen
    setTimeout(() => {
        snowflake.remove();
    }, fallDuration * 1000); // Remove after the fall duration (converted to ms)
}

// Start the snowfall effect by creating snowflakes at intervals
function startSnowfall() {
    setInterval(createSnowflake, snowfallSpeed);
}

// Start the snowfall effect when the page loads
startSnowfall();