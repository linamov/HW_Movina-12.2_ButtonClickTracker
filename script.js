const container = document.getElementById('buttonContainer');

container.addEventListener('click', function(event) {
    const clickedButton = event.target;

    if (clickedButton.tagName === 'BUTTON') {
        const name = clickedButton.getAttribute('data-name');
        alert(`You clicked: ${name}`);
    }
});
