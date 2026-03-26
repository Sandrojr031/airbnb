function abrirCheckIn() {
    document.getElementById('modalCheckIn').style.display = 'flex';
}

function fecharCheckIn() {
    document.getElementById('modalCheckIn').style.display = 'none';
}

function processarCheckIn(event) {
    event.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const cpf = document.getElementById('cpf').value;
    const dataNascimento = document.getElementById('dataNascimento').value;
    
    // Aqui você pode enviar os dados para um servidor ou WhatsApp
    console.log('Check-in realizado:', { nome, cpf, dataNascimento });
    
    // Exemplo: Enviar para WhatsApp com os dados
    const mensagem = `*Check-in - Apê Marola*%0ANome: ${nome}%0ACPF: ${cpf}%0AData de Nascimento: ${dataNascimento}`;
    const whatsappLink = `https://wa.me/+558299933754?text=${mensagem}`;
    window.open(whatsappLink, '_blank');
    
    // Limpar formulário e fechar modal
    document.getElementById('formularioCheckIn').reset();
    fecharCheckIn();
}

// Fechar modal ao clicar fora dele
window.addEventListener('click', function(event) {
    const modal = document.getElementById('modalCheckIn');
    const modalCheckOut = document.getElementById('modalCheckOut');
    const modalGallery = document.getElementById('modalGallery');
    if (event.target === modal) {
        fecharCheckIn();
    }
    if (event.target === modalCheckOut) {
        fecharCheckOut();
    }
    if (modalGallery && event.target === modalGallery) {
        closeGallery();
    }
});

// Formatar CPF automaticamente
const cpfInput = document.getElementById('cpf');
if (cpfInput) {
    cpfInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            value = value.replace(/^(\d{3})(\d)/, '$1.$2');
            value = value.replace(/(\d{3})\.(\d{3})(\d)/, '$1.$2.$3');
            value = value.replace(/(\d{3})\.(\d{3})\.(\d{3})(\d)/, '$1.$2.$3-$4');
        }
        e.target.value = value;
    });
}

// Funções de Check-out
function abrirCheckOut() {
    document.getElementById('modalCheckOut').style.display = 'flex';
}

function fecharCheckOut() {
    document.getElementById('modalCheckOut').style.display = 'none';
    document.getElementById('previewFotos').innerHTML = '';
    document.getElementById('formularioCheckOut').reset();
}

// Preview de fotos
const fotosInput = document.getElementById('fotosCheckOut');
if (fotosInput) {
    fotosInput.addEventListener('change', function(e) {
        const preview = document.getElementById('previewFotos');
        preview.innerHTML = '';
        
        const files = Array.from(e.target.files);
        console.log(`${files.length} foto(s) selecionada(s)`);
        
        files.forEach((file, index) => {
            const reader = new FileReader();
            reader.onload = function(event) {
                const img = document.createElement('img');
                img.src = event.target.result;
                img.alt = `Foto ${index + 1}`;
                preview.appendChild(img);
            };
            reader.readAsDataURL(file);
        });
    });
}

function processarCheckOut(event) {
    event.preventDefault();
    
    const fotosInput = document.getElementById('fotosCheckOut');
    const files = fotosInput.files;
    
    if (files.length === 0) {
        alert('Selecione pelo menos uma foto');
        return;
    }
    
    console.log(`Processando ${files.length} foto(s) para check-out`);
    
    // Criar mensagem WhatsApp
    const mensagem = `*Check-out - Apê Marola*%0AFotos enviadas: ${files.length}`;
    const whatsappLink = `https://wa.me/+558299933754?text=${mensagem}`;
    
    // Abrir WhatsApp (o usuário precisará enviar as fotos manualmente)
    window.open(whatsappLink, '_blank');
    
    // Exibir instrução
    alert(`Por favor, envie as ${files.length} foto(s) via WhatsApp para confirmar o check-out.`);
    
    // Limpar e fechar
    document.getElementById('formularioCheckOut').reset();
    document.getElementById('previewFotos').innerHTML = '';
    fecharCheckOut();
}

// Efeito de mudar o header ao rolar a página
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = '#f4f1ea';
    } else {
        header.style.background = '#ffffff';
    }
});

// --- Galeria minimalista acionada por 'O Apê' ---
(() => {
    const linkApe = document.getElementById('link-ape');
    const modalGallery = document.getElementById('modalGallery');
    const lightbox = document.getElementById('lightbox');
    const thumbNodes = Array.from(document.querySelectorAll('.gallery-thumb'));
    let galleryImages = thumbNodes.map(n => ({ src: n.dataset.full, alt: n.alt || '' }));
    let currentIndex = 0;

    function openGallery(e) {
        if (e) e.preventDefault();
        if (!modalGallery) return;
        modalGallery.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    window.closeGallery = function() {
        if (!modalGallery) return;
        modalGallery.style.display = 'none';
        closeLightbox();
        document.body.style.overflow = '';
    };

    function showLightbox(i) {
        currentIndex = (i + galleryImages.length) % galleryImages.length;
        const img = document.getElementById('lightboxImg');
        const cap = document.getElementById('lightboxCaption');
        if (!img) return;
        img.src = galleryImages[currentIndex].src;
        img.alt = galleryImages[currentIndex].alt;
        cap.textContent = galleryImages[currentIndex].alt;
        if (lightbox) lightbox.style.display = 'flex';
    }

    window.closeLightbox = function() {
        if (!lightbox) return;
        lightbox.style.display = 'none';
        const img = document.getElementById('lightboxImg');
        if (img) img.src = '';
    };

    window.galleryNext = function() { showLightbox(currentIndex + 1); };
    window.galleryPrev = function() { showLightbox(currentIndex - 1); };

    // abrir ao clicar no link
    if (linkApe) linkApe.addEventListener('click', openGallery);

    // thumbnails -> abrir lightbox
    thumbNodes.forEach(node => {
        node.addEventListener('click', function() {
            const idx = parseInt(this.dataset.index, 10) || 0;
            showLightbox(idx);
        });
    });

    // teclado (Esc, setas)
    window.addEventListener('keydown', function(e) {
        if (!(modalGallery && modalGallery.style.display === 'flex')) return;
        if (e.key === 'Escape') closeGallery();
        if (e.key === 'ArrowRight') galleryNext();
        if (e.key === 'ArrowLeft') galleryPrev();
    });

})();

// Scroll suave ao topo via botão da logo
function scrollToTopSmooth() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

const btnTop = document.getElementById('btn-top');
if (btnTop) {
    btnTop.addEventListener('click', function(e) {
        e.preventDefault();
        scrollToTopSmooth();
    });
}

// Marcar tarefa como concluída no TODO list (local note)