// small helpers and demo interactivity
$(function () {
    // dynamic year
    $('#year').text(new Date().getFullYear());

    // simple contact form demo
    $('#contactForm').on('submit', function (e) {
        e.preventDefault();
        alert('This site is a static demo. To receive messages, set up Netlify Forms, Formspree, or a backend endpoint.');
    });

    // keyboard shortcut: press "r" to open resume (demo)
    $(document).on('keydown', function (e) {
        if (e.key === 'r' && !e.metaKey && !e.ctrlKey) {
            window.location.href = 'resume.html';
        }
    });
});
