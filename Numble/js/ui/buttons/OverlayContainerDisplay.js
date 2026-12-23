export class OverlayContainerDisplay {
    constructor() {
        this.background = document.createElement('div');
        this.background.className = 'overlay-container-background';

        this.container = document.createElement('div');
        this.container.className = 'overlay-container';
        this.background.appendChild(this.container);

        this.header = document.createElement('div');
        this.header.className = 'overlay-container-header';
        this.container.appendChild(this.header);

        this.title = document.createElement('h1');
        this.title.className = 'overlay-container-title';
        this.header.appendChild(this.title);

        this.closeButton = document.createElement('button');
        this.closeButton.className = 'overlay-container-close-button';
        this.closeButton.innerHTML = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g id="Menu / Close_LG"> <path id="Vector" d="M21 21L12 12M12 12L3 3M12 12L21.0001 3M12 12L3 21.0001" stroke="#E0E0E0" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path> </g> </g></svg>';
        this.header.appendChild(this.closeButton);

        document.body.appendChild(this.background);
        this.hide();

        this.background.addEventListener('click', (event) => {
            if (event.target === this.background) {
                this.hide();
            }
        });

        this.closeButton.addEventListener('click', () => {
            this.hide();
        });
    }

    show(title) {
        this.title.textContent = title;
        this.background.style.display = 'flex';
    }

    hide() {
        this.background.style.display = 'none';
    }
}