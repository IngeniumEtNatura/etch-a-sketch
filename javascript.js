// DOM References
const input = document.querySelector("#grid")
const form = document.querySelector("form")
const container = document.querySelector(".container")

//Function
function gridGeneration () {
    const x = input.valueAsNumber;
    const total = x * x;
    const size = container.clientWidth / x;

    container.replaceChildren();

    for ( let i = 0; i < total; i++) {
        const square = document.createElement("div");
        square.style.height = size + "px";
        square.style.width = size + "px";
        let opacity = 0;

        container.appendChild(square);

        square.addEventListener("mouseover", function() {
            square.style.backgroundColor = "#87788b";
                if (opacity < 1.0) {
                    opacity += 0.1;
                    square.style.opacity = opacity;
                }
        })
    }
}
gridGeneration();

// Event Listener
form.addEventListener("submit", function(event) {
    event.preventDefault();
    gridGeneration();
});


// Create function for grid generation
    // 'Default' should be a 16 x 16 grid on page load
    // User input should be taken, squared, and then that many squares produced
        // Square size = Container width / User input
        // Create square, assign properties/styling, attach event listener, append to container
    // IF squares exist, remove them before generating new grid on form submission

// Create function for the drawing aspect using 'hover'
    // Color should persis after mouse leaves sqaure

// Create event listeners for input and mouse hovers
    // Form submissions generate a new grid
    // Mouse entering a square changes its color
