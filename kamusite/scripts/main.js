const mobileMenu = document.getElementById('mobile-menu');
        const navList = document.getElementById('nav-list');
        const navLinks = document.querySelectorAll('#nav-list a');

        // Toggle l'ouverture du menu mobile
        mobileMenu.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            navList.classList.toggle('active');
        });

        // Ferme automatiquement le menu lors du clic sur un lien de navigation
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                navList.classList.remove('active');
            });
        });