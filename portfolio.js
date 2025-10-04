window.addEventListener('resize', function() {
    const width = window.innerWidth;
    if (width < 600) {
        // Code for mobile view adjustments
        console.log("Mobile view");
    } else if (width < 900) {
        // Code for tablet view adjustments
        console.log("Tablet view");
    } else {
        // Code for desktop view adjustments
        console.log("Desktop view");
    }
});

// You can also adjust classes or styles dynamically based on the viewport size
function adjustLayout() {
    const body = document.body;
    if (window.innerWidth < 600) {
        body.classList.add('mobile');
        body.classList.remove('tablet', 'desktop');
    } else if (window.innerWidth < 900) {
        body.classList.add('tablet');
        body.classList.remove('mobile', 'desktop');
    } else {
        body.classList.add('desktop');
        body.classList.remove('mobile', 'tablet');
    }
}

// Call the function on load and resize
window.addEventListener('load', adjustLayout);
window.addEventListener('resize', adjustLayout);
