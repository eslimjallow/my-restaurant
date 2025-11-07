/**
 * JavaScript para la página de Galería
 * Maneja el filtrado de imágenes de la galería
 */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        initGalleryFilters();
    });

    /**
     * Inicializa los filtros de la galería
     */
    function initGalleryFilters() {
        const filterButtons = document.querySelectorAll('#galleryFilters .filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        if (!filterButtons.length || !galleryItems.length) return;

        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const filter = this.getAttribute('data-filter');

                // Remover clase active de todos los botones
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Agregar clase active al botón clickeado
                this.classList.add('active');

                // Filtrar items de la galería
                galleryItems.forEach(item => {
                    const category = item.getAttribute('data-category');

                    if (filter === 'all' || category === filter) {
                        // Mostrar item
                        setTimeout(() => {
                            item.classList.add('active');
                        }, 100);
                    } else {
                        // Ocultar item
                        item.classList.remove('active');
                    }
                });
            });
        });
    }

})();






