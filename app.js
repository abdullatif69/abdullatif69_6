document.addEventListener('DOMContentLoaded', () => {
    // Sticky Header effekti (Skroll qilganda menyu o'zgarishi)
    const header = document.querySelector('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Aloqa formasi uchun (contact.html sahifasida)
    const contactForm = document.querySelector('form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault(); // Sahifa qayta yuklanishini to'xtatish
            alert("Xabaringiz muvaffaqiyatli yuborildi! Tez orada siz bilan bog'lanamiz.");
            contactForm.reset();
        });
    }
});