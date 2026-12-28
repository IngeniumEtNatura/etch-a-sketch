Pseudocode and Planning Breakdown

// HTML skeleton should house input fields for grid size (width x height) and div container for squares.
// HTML will need to link to css and javascript file
// <div> container should be defined in CSS (size, border, etc)
// Create form field for users to input a number from 1 - 100
    // Default on page load should be a 16 x 16 grid
    // Any number input larger than 100 should default to the maximum of 100
    // Negative numbers and zeroes should default to the minimum of 1
    // Empty submissions will also default to 1
// A 'Generate' button will be the event trigger to generate the grid
// Functions for creating squares based on input choice
// Set-up hover function to change square color
/ Color should persist when the cursor leaves the box
// Use Flexbox to create the grid instead of CSS Grid
// When a new grid is created, the old grid is removed and a new one generated.
// The same total space should remain the same
// Newly generate grids should essentially 'reset' to a blank grid with the same functionality.