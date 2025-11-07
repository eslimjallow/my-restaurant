/**
 * JavaScript for Reservations page
 * Handles reservation form and validations
 */

(function() {
    'use strict';

    document.addEventListener('DOMContentLoaded', function() {
        initReservationForm();
    });

    /**
     * Inicializa el formulario de reservaciones
     */
    function initReservationForm() {
        const reservationForm = document.getElementById('reservationForm');
        
        if (!reservationForm) return;

        reservationForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Validar formulario
            if (validateForm(this)) {
                // Obtener datos del formulario
                const formData = {
                    name: this.querySelector('#name').value,
                    email: this.querySelector('#email').value,
                    phone: this.querySelector('#phone').value,
                    date: this.querySelector('#date').value,
                    time: this.querySelector('#time').value,
                    guests: this.querySelector('#guests').value,
                    specialRequests: this.querySelector('#special-requests').value
                };

                // Aquí puedes integrar con tu backend o servicio de reservaciones
                // Por ahora, solo mostramos un mensaje de confirmación
                showSuccessMessage(formData);
                this.reset();
            }
        });

        // Validación en tiempo real
        const inputs = reservationForm.querySelectorAll('input, select, textarea');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateField(this);
            });
        });
    }

    /**
     * Valida el formulario completo
     */
    function validateForm(form) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');

        requiredFields.forEach(field => {
            if (!validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Valida un campo individual
     */
    function validateField(field) {
        const value = field.value.trim();
        let isValid = true;
        let errorMessage = '';

        // Remove previous error messages
        removeFieldError(field);

        // Validate required field
        if (field.hasAttribute('required') && !value) {
            isValid = false;
            errorMessage = 'This field is required';
        }

        // Validate email
        if (field.type === 'email' && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid email address';
            }
        }

        // Validate phone
        if (field.type === 'tel' && value) {
            const phoneRegex = /^[+]?[(]?[0-9]{1,4}[)]?[-\s.]?[(]?[0-9]{1,4}[)]?[-\s.]?[0-9]{1,9}$/;
            if (!phoneRegex.test(value)) {
                isValid = false;
                errorMessage = 'Please enter a valid phone number';
            }
        }

        // Show error if exists
        if (!isValid) {
            showFieldError(field, errorMessage);
        }

        return isValid;
    }

    /**
     * Muestra un error en un campo
     */
    function showFieldError(field, message) {
        field.style.borderColor = '#e74c3c';
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.color = '#e74c3c';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '0.25rem';
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
    }

    /**
     * Remueve el mensaje de error de un campo
     */
    function removeFieldError(field) {
        field.style.borderColor = '';
        
        const errorDiv = field.parentNode.querySelector('.field-error');
        if (errorDiv) {
            errorDiv.remove();
        }
    }

    /**
     * Shows success message
     */
    function showSuccessMessage(formData) {
        const message = `
            Reservation successfully made!
            
            Name: ${formData.name}
            Date: ${formData.date}
            Time: ${formData.time}
            Guests: ${formData.guests}
            
            We have sent a confirmation email to ${formData.email}
        `;
        
        alert(message);
    }

})();

