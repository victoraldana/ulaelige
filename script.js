document.addEventListener('DOMContentLoaded', () => {
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    // Elementos del Hero
    const mainImg = document.getElementById('main-candidate-img');
    const mainLastname = document.getElementById('main-candidate-lastname');
    const mainFirstname = document.getElementById('main-candidate-firstname');
    const shortBio = document.getElementById('main-candidate-short-bio');
    const floatingInfo = document.getElementById('floating-info');
    
    // Elementos del Modal
    const modal = document.getElementById('bio-modal');
    const btnVerMas = document.getElementById('btn-ver-mas');
    const closeModal = document.querySelector('.close-modal');
    const modalImg = document.getElementById('modal-img');
    const modalName = document.getElementById('modal-name');
    const modalFullBio = document.getElementById('modal-full-bio');
    
    let currentIndex = 0;
    const totalCandidates = thumbnails.length;
    
    // Variable para almacenar datos del candidato activo actual para el modal
    let currentCandidateData = {
        name: "",
        img: "",
        fullBio: ""
    };
    
    function updateActiveCandidate(index) {
        thumbnails.forEach(t => t.classList.remove('active'));
        
        const targetThumb = thumbnails[index];
        targetThumb.classList.add('active');
        
        const imgPath = targetThumb.getAttribute('data-img');
        const lastname = targetThumb.getAttribute('data-lastname');
        const firstname = targetThumb.getAttribute('data-firstname');
        const shortText = targetThumb.getAttribute('data-short');
        const fullText = targetThumb.getAttribute('data-full');
        
        // Guardar para el modal
        currentCandidateData = {
            name: `${firstname} ${lastname}`,
            img: imgPath,
            fullBio: fullText
        };
        
        // Animación de salida
        mainImg.style.opacity = '0';
        mainImg.style.transform = 'scale(0.95)';
        floatingInfo.style.opacity = '0';
        floatingInfo.style.transform = 'translateY(-40%)'; // Ligeramente hacia arriba
        
        setTimeout(() => {
            // Actualizar contenido
            mainImg.src = imgPath;
            mainLastname.textContent = lastname;
            mainFirstname.textContent = firstname;
            shortBio.textContent = shortText;
            
            // Animación de entrada
            setTimeout(() => {
                mainImg.style.opacity = '1';
                mainImg.style.transform = 'scale(1)';
                floatingInfo.style.opacity = '1';
                floatingInfo.style.transform = window.innerWidth <= 768 ? 'none' : 'translateY(-50%)';
            }, 50);
        }, 300);
        
        currentIndex = index;
    }
    
    // Eventos Click en Thumbnails
    thumbnails.forEach(thumb => {
        thumb.addEventListener('click', () => {
            const index = parseInt(thumb.getAttribute('data-index'));
            if (index !== currentIndex) {
                updateActiveCandidate(index);
                resetAutoPlay();
            }
        });
    });
    
    // Auto-play functionality
    let autoPlayInterval = setInterval(() => {
        let nextIndex = (currentIndex + 1) % totalCandidates;
        updateActiveCandidate(nextIndex);
    }, 5000);
    
    function resetAutoPlay() {
        clearInterval(autoPlayInterval);
        autoPlayInterval = setInterval(() => {
            let nextIndex = (currentIndex + 1) % totalCandidates;
            updateActiveCandidate(nextIndex);
        }, 5000);
    }
    
    // Funciones del Modal
    function openModal() {
        // Pausar autoplay mientras se lee
        clearInterval(autoPlayInterval);
        
        // Cargar datos
        modalImg.src = currentCandidateData.img;
        modalName.textContent = currentCandidateData.name;
        modalFullBio.textContent = currentCandidateData.fullBio;
        
        modal.classList.add('active');
    }
    
    function closeBioModal() {
        modal.classList.remove('active');
        // Reiniciar autoplay al cerrar
        resetAutoPlay();
    }
    
    btnVerMas.addEventListener('click', openModal);
    closeModal.addEventListener('click', closeBioModal);
    
    // Cerrar modal al hacer click fuera
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeBioModal();
        }
    });
    
    // Smooth scrolling
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#rector') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
                document.querySelector(targetId).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Inicializar variables del modal para el primer candidato al cargar
    if(thumbnails.length > 0) {
        const first = thumbnails[0];
        currentCandidateData = {
            name: `${first.getAttribute('data-firstname')} ${first.getAttribute('data-lastname')}`,
            img: first.getAttribute('data-img'),
            fullBio: first.getAttribute('data-full')
        };
    }
});
