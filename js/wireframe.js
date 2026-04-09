/* ============================================
   SKYBOOKER WIREFRAME JS
   Interactive components
   ============================================ */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initMobileMenu();
    initDropdowns();
    initModals();
    initTabs();
    initSeats();
    initToasts();
    initAdminSidebar();
    initSearchForm();
});

// === Mobile Menu ===
function initMobileMenu() {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('.nav');
    
    if (menuToggle && nav) {
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
    }
}

// === Dropdowns ===
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger');
        
        if (trigger) {
            trigger.addEventListener('click', function(e) {
                e.stopPropagation();
                
                // Close other dropdowns
                dropdowns.forEach(d => {
                    if (d !== dropdown) d.classList.remove('active');
                });
                
                dropdown.classList.toggle('active');
            });
        }
    });
    
    // Close dropdowns when clicking outside
    document.addEventListener('click', function() {
        dropdowns.forEach(d => d.classList.remove('active'));
    });
}

// === Modals ===
function initModals() {
    // Open modal buttons
    const modalTriggers = document.querySelectorAll('[data-modal]');
    modalTriggers.forEach(trigger => {
        trigger.addEventListener('click', function() {
            const modalId = this.getAttribute('data-modal');
            openModal(modalId);
        });
    });
    
    // Close modal buttons
    const closeButtons = document.querySelectorAll('.modal-close, [data-modal-close]');
    closeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal-overlay');
            if (modal) closeModal(modal.id);
        });
    });
    
    // Close on overlay click
    const overlays = document.querySelectorAll('.modal-overlay');
    overlays.forEach(overlay => {
        overlay.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal(this.id);
            }
        });
    });
}

function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    }
}

// === Tabs ===
function initTabs() {
    const tabContainers = document.querySelectorAll('.tabs-container');
    
    tabContainers.forEach(container => {
        const tabs = container.querySelectorAll('.tab');
        const contents = container.querySelectorAll('.tab-content');
        
        tabs.forEach(tab => {
            tab.addEventListener('click', function() {
                const targetId = this.getAttribute('data-tab');
                
                // Update tabs
                tabs.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
                
                // Update content
                contents.forEach(c => c.classList.remove('active'));
                const targetContent = container.querySelector(`#${targetId}`);
                if (targetContent) targetContent.classList.add('active');
            });
        });
    });
}

// === Seat Selection ===
function initSeats() {
    const seatMaps = document.querySelectorAll('.seat-map');
    
    seatMaps.forEach(seatMap => {
        const seats = seatMap.querySelectorAll('.seat:not(.seat-taken):not(.seat-blocked)');
        const summaryEl = document.querySelector('.selected-seats-summary');
        let selectedSeats = [];
        
        seats.forEach(seat => {
            seat.addEventListener('click', function() {
                const seatId = this.getAttribute('data-seat');
                
                if (this.classList.contains('seat-selected')) {
                    this.classList.remove('seat-selected');
                    selectedSeats = selectedSeats.filter(s => s !== seatId);
                } else {
                    this.classList.add('seat-selected');
                    selectedSeats.push(seatId);
                }
                
                updateSeatSummary(selectedSeats, summaryEl);
            });
        });
    });
}

function updateSeatSummary(seats, summaryEl) {
    if (summaryEl) {
        if (seats.length > 0) {
            summaryEl.innerHTML = `
                <strong>Ghế đã chọn:</strong> ${seats.join(', ')}
                <br><small>${seats.length} ghế</small>
            `;
        } else {
            summaryEl.innerHTML = '<span class="text-muted">Chưa chọn ghế</span>';
        }
    }
}

// === Toast Notifications ===
function initToasts() {
    window.showToast = function(message, duration = 3000) {
        const toast = document.getElementById('toast');
        if (toast) {
            toast.querySelector('.toast-message').textContent = message;
            toast.classList.add('show');
            
            setTimeout(() => {
                toast.classList.remove('show');
            }, duration);
        }
    };
}

// === Admin Sidebar ===
function initAdminSidebar() {
    const sidebarToggle = document.querySelector('.admin-sidebar-toggle');
    const sidebar = document.querySelector('.admin-sidebar');
    const overlay = document.querySelector('.admin-overlay');
    
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            if (overlay) overlay.classList.toggle('active');
        });
    }
    
    if (overlay) {
        overlay.addEventListener('click', function() {
            sidebar.classList.remove('active');
            this.classList.remove('active');
        });
    }
}

// === Search Form Enhancement ===
function initSearchForm() {
    const searchForm = document.querySelector('.search-flight-form');
    
    if (searchForm) {
        // Swap airports button
        const swapBtn = searchForm.querySelector('.swap-airports');
        if (swapBtn) {
            swapBtn.addEventListener('click', function() {
                const from = searchForm.querySelector('[name="from"]');
                const to = searchForm.querySelector('[name="to"]');
                
                if (from && to) {
                    const temp = from.value;
                    from.value = to.value;
                    to.value = temp;
                }
            });
        }
        
        // Trip type toggle
        const tripType = searchForm.querySelector('[name="trip-type"]');
        const returnDate = searchForm.querySelector('.return-date-group');
        
        if (tripType && returnDate) {
            tripType.addEventListener('change', function() {
                returnDate.style.display = this.value === 'roundtrip' ? 'block' : 'none';
            });
        }
        
        // Passenger counter
        const passengerDisplay = searchForm.querySelector('.passenger-display');
        const passengerPopup = searchForm.querySelector('.passenger-popup');
        
        if (passengerDisplay && passengerPopup) {
            passengerDisplay.addEventListener('click', function(e) {
                e.stopPropagation();
                passengerPopup.classList.toggle('active');
            });
            
            // Plus/Minus buttons
            const counters = passengerPopup.querySelectorAll('.counter');
            counters.forEach(counter => {
                const minusBtn = counter.querySelector('.counter-minus');
                const plusBtn = counter.querySelector('.counter-plus');
                const valueEl = counter.querySelector('.counter-value');
                
                if (minusBtn && plusBtn && valueEl) {
                    minusBtn.addEventListener('click', function() {
                        let value = parseInt(valueEl.textContent);
                        if (value > 0) valueEl.textContent = value - 1;
                        updatePassengerDisplay();
                    });
                    
                    plusBtn.addEventListener('click', function() {
                        let value = parseInt(valueEl.textContent);
                        if (value < 9) valueEl.textContent = value + 1;
                        updatePassengerDisplay();
                    });
                }
            });
            
            function updatePassengerDisplay() {
                const adults = parseInt(passengerPopup.querySelector('[data-type="adult"] .counter-value').textContent);
                const children = parseInt(passengerPopup.querySelector('[data-type="child"] .counter-value').textContent);
                const infants = parseInt(passengerPopup.querySelector('[data-type="infant"] .counter-value').textContent);
                
                let text = `${adults} Người lớn`;
                if (children > 0) text += `, ${children} Trẻ em`;
                if (infants > 0) text += `, ${infants} Em bé`;
                
                passengerDisplay.querySelector('.passenger-text').textContent = text;
            }
        }
    }
}

// === Form Validation Helper ===
function validateForm(form) {
    const inputs = form.querySelectorAll('[required]');
    let isValid = true;
    
    inputs.forEach(input => {
        const formGroup = input.closest('.form-group');
        const errorEl = formGroup ? formGroup.querySelector('.form-error') : null;
        
        if (!input.value.trim()) {
            isValid = false;
            input.classList.add('error');
            if (errorEl) errorEl.textContent = 'Vui lòng nhập trường này';
        } else {
            input.classList.remove('error');
            if (errorEl) errorEl.textContent = '';
        }
    });
    
    return isValid;
}

// === Number Formatting ===
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(amount);
}

function formatDate(date) {
    return new Intl.DateTimeFormat('vi-VN', {
        weekday: 'short',
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
    }).format(new Date(date));
}

// === Loading State ===
function setLoading(element, isLoading) {
    if (isLoading) {
        element.classList.add('loading');
        element.setAttribute('disabled', 'disabled');
        element.dataset.originalText = element.innerHTML;
        element.innerHTML = '<span class="spinner"></span> Đang xử lý...';
    } else {
        element.classList.remove('loading');
        element.removeAttribute('disabled');
        if (element.dataset.originalText) {
            element.innerHTML = element.dataset.originalText;
        }
    }
}

// === Smooth Scroll ===
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const targetId = this.getAttribute('href');
        if (targetId !== '#') {
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
    });
});

// === Escape Key Handler ===
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        // Close modals
        document.querySelectorAll('.modal-overlay.active').forEach(modal => {
            closeModal(modal.id);
        });
        
        // Close dropdowns
        document.querySelectorAll('.dropdown.active').forEach(d => {
            d.classList.remove('active');
        });
    }
});
