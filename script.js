const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function() {
    if (window.scrollY > 45) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
});
  

const tabBtns = document.querySelectorAll('.category-btn');
const tabContents = document.querySelectorAll('.menu-container');
    
tabBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const tabId = this.getAttribute('data-tab');
            
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
    
        this.classList.add('active');
        document.getElementById(tabId).classList.add('active');
    });
}); 

