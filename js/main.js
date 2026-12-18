document.addEventListener('DOMContentLoaded', () => {
    // ================= MENÚ OBTURADOR (TODAS LAS PESTAÑAS) =================
    const shutterBtn = document.getElementById('shutter-toggle');
    const shutterMenu = document.getElementById('shutter-menu');

    if (shutterBtn && shutterMenu) {
        function setShutterState(open) {
            shutterBtn.classList.toggle('is-open', open);
            shutterMenu.classList.toggle('is-open', open);
            shutterBtn.setAttribute('aria-expanded', String(open));
            shutterMenu.setAttribute('aria-hidden', String(!open));
        }

        shutterBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = shutterMenu.classList.contains('is-open');
            setShutterState(!isOpen);
        });

        shutterMenu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => setShutterState(false));
        });

        document.addEventListener('click', (e) => {
            if (!shutterMenu.contains(e.target) && !shutterBtn.contains(e.target)) {
                setShutterState(false);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && shutterMenu.classList.contains('is-open')) {
                setShutterState(false);
            }
        });
    }

    // ================= FILTROS DE GALERÍA (PHOTOS) =================
    const filterButtons = document.querySelectorAll('.gallery-filters button');
    const galleryItems = document.querySelectorAll('.gallery-grid .photo-item, .gallery-grid .coming-soon-banner');

    if (filterButtons.length > 0 && galleryItems.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', () => {
                filterButtons.forEach(btn => {
                    btn.style.color = 'var(--text-muted)';
                    btn.style.borderColor = 'var(--border-color)';
                    btn.style.backgroundColor = 'transparent';
                });

                button.style.color = 'var(--surface-color)';
                button.style.borderColor = 'var(--text-main)';
                button.style.backgroundColor = 'var(--text-main)';

                const filterValue = (button.dataset.filter || button.textContent).trim().toLowerCase();

                galleryItems.forEach(item => {
                    const category = (item.getAttribute('data-category') || '').toLowerCase();
                    const isBanner = item.classList.contains('coming-soon-banner');
                    const matches = (filterValue === 'all' && !isBanner) || (category === filterValue);

                    if (item._fadeTimer) {
                        clearTimeout(item._fadeTimer);
                    }

                    if (matches) {
                        item.classList.remove('hidden');
                        item.style.display = 'block';
                        requestAnimationFrame(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        });
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(15px)';
                        item._fadeTimer = setTimeout(() => {
                            item.classList.add('hidden');
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ================= FILTROS DE DISEÑO (TODOS / MOCKUPS / LOGOS) =================
    const designFilterButtons = document.querySelectorAll('.design-filter-btn');
    const designCards = document.querySelectorAll('.design-card');

    if (designFilterButtons.length > 0 && designCards.length > 0) {
        designFilterButtons.forEach(button => {
            button.addEventListener('click', () => {
                designFilterButtons.forEach(btn => btn.classList.remove('active'));
                button.classList.add('active');

                const filter = (button.getAttribute('data-filter') || 'all').toLowerCase();

                designCards.forEach(card => {
                    const type = (card.getAttribute('data-type') || '').toLowerCase();
                    const matches = filter === 'all' || filter === type;

                    if (card._fadeTimer) {
                        clearTimeout(card._fadeTimer);
                    }

                    if (matches) {
                        card.classList.remove('hidden');
                        card.style.display = 'flex';
                        requestAnimationFrame(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        });
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(15px)';
                        card._fadeTimer = setTimeout(() => {
                            card.classList.add('hidden');
                            card.style.display = 'none';
                        }, 250);
                    }
                });
            });
        });
    }

    // ================= ZOOM DIRECTO EN EL MISMO LUGAR =================
    const zoomableImages = document.querySelectorAll('.design-thumb img, .gallery-photo');

    function clearAllZooms(exceptImg = null) {
        zoomableImages.forEach(img => {
            if (img !== exceptImg) {
                img.classList.remove('zoom-active');
                img.style.cursor = 'zoom-in';
            }
        });
    }

    zoomableImages.forEach(img => {
        img.style.cursor = 'zoom-in';

        img.addEventListener('click', (e) => {
            e.stopPropagation();
            const isAlreadyZoomed = img.classList.contains('zoom-active');
            clearAllZooms(img);

            if (isAlreadyZoomed) {
                img.classList.remove('zoom-active');
                img.style.cursor = 'zoom-in';
            } else {
                img.classList.add('zoom-active');
                img.style.cursor = 'zoom-out';
            }
        });
    });

    // Quitar zoom al hacer clic fuera de la imagen o con Escape
    document.addEventListener('click', () => {
        clearAllZooms();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            clearAllZooms();
        }
    });
});