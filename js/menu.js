/**
 * JavaScript para la página de Menú
 * Maneja el filtrado de categorías del menú
 */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        initMenuFilters();
    });

    /**
     * Inicializa los filtros del menú
     */
    function initMenuFilters() {
        const filterButtons = document.querySelectorAll('#menuFilters .filter-btn');
        const menuCategories = document.querySelectorAll('.menu-category');

        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                const category = this.getAttribute('data-category');

                // Remover clase active de todos los botones
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Agregar clase active al botón clickeado
                this.classList.add('active');

                // Mostrar/ocultar categorías según el filtro
                if (category === 'all') {
                    menuCategories.forEach(cat => {
                        cat.style.display = 'block';
                        fadeIn(cat);
                    });
                } else {
                    menuCategories.forEach(cat => {
                        if (cat.getAttribute('data-category') === category) {
                            cat.style.display = 'block';
                            fadeIn(cat);
                        } else {
                            fadeOut(cat, function() {
                                cat.style.display = 'none';
                            });
                        }
                    });
                }
            });
        });
    }

    /**
     * Animación fade in
     */
    function fadeIn(element) {
        element.style.opacity = '0';
        element.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            element.style.opacity = '1';
        }, 10);
    }

    /**
     * Animación fade out
     */
    function fadeOut(element, callback) {
        element.style.transition = 'opacity 0.3s ease';
        element.style.opacity = '0';
        
        setTimeout(() => {
            if (callback) callback();
        }, 300);
    }

})();






