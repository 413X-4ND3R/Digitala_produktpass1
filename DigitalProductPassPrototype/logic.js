document.addEventListener('DOMContentLoaded', () => {
    initializeUI();
});

/* Förberedelser */
function initializeUI() {
    const stack = document.querySelector('.button-stack');
    const buttons = document.querySelectorAll('.grid-button');

    buttons.forEach(button => {
        button.addEventListener('click', () => {

            // Tilldelar klasser för att expandera och kollapsa knappen
            if (button.classList.contains('expanded')) {
                // ta bort "has-expanded"-läget och spela animationen
                stack.classList.remove('has-expanded');

                // Återställ alla knappar
                buttons.forEach(b => {
                    b.classList.remove('expanded', 'collapsed');
                });

                // Delay
                setTimeout(() => {
                    // Körs endast om vi inte snabbt klickat upp den igen
                    if (!stack.classList.contains('has-expanded')) {
                        stack.style.height = '';
                    }
                }, 500);
            } else {
                // Klickar på en annan knapp:
                // Säkerhetsfunktion som låser höjden på knappen så att den inte kan ändra storlek under animationen.
                if (!stack.classList.contains('has-expanded')) {
                    const currentHeight = stack.offsetHeight;
                    stack.style.height = `${currentHeight}px`;
                    stack.classList.add('has-expanded');
                }

                buttons.forEach(b => {
                    if (b === button) {
                        b.classList.add('expanded');
                        b.classList.remove('collapsed');
                    } else {
                        b.classList.add('collapsed');
                        b.classList.remove('expanded');
                    }
                });
            }
        });
    });

    // Hamburgermeny-logik: Hanterar rullgardinseffekten med "sticker"-reveal
    const hamburgerTrigger = document.getElementById('hamburgerTrigger');
    const menuOverlay = document.getElementById('menuOverlay');

    if (hamburgerTrigger && menuOverlay) {
        hamburgerTrigger.addEventListener('click', () => {
            // Växlar klassen 'active' på overlay-diven
            menuOverlay.classList.toggle('active');

            // Loggar händelsen för att underlätta felsökning
            console.log('Hamburgermeny (sticker-reveal) togglad: ' + (menuOverlay.classList.contains('active') ? 'Öppen' : 'Stängd'));
        });

        // Stäng menyn om man klickar utanför rullgardinen
        document.addEventListener('click', (event) => {
            const isClickInsideMenu = menuOverlay.contains(event.target);
            const isClickOnTrigger = hamburgerTrigger.contains(event.target);

            if (menuOverlay.classList.contains('active') && !isClickInsideMenu && !isClickOnTrigger) {
                menuOverlay.classList.remove('active');
                console.log('Menyn stängdes genom klick utanför.');
            }
        });
    }
}
