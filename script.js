document.addEventListener('DOMContentLoaded', function() {
    const btn = document.querySelector('.youtube-btn');
    btn.addEventListener('click', function() {
        alert('Você será redirecionado para o canal do YouTube Cearocas!');
    });

    // Example: Toggle project details
    document.querySelectorAll('.project-title').forEach(function(title) {
        title.addEventListener('click', function() {
            const desc = this.nextElementSibling;
            desc.classList.toggle('show');
        });
    });
});
