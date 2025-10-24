// Grid functionality for image gallery
class GridManager {
    constructor() {
        this.init();
    }

    init() {
        this.bindEvents();
    }

    bindEvents() {
        const gridItems = document.querySelectorAll('.grid-item');
        
        gridItems.forEach(item => {
            item.addEventListener('click', (e) => {
                this.openImageModal(item);
            });
        });
    }

    openImageModal(gridItem) {
        const img = gridItem.querySelector('.grid-image');
        if (img) {
            const src = img.src;
            const alt = img.alt;
            
            // Use existing modal functionality
            if (window.openImageModal) {
                window.openImageModal(src, alt);
            }
        }
    }
}

// Initialize grid manager when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    window.gridManager = new GridManager();
});

