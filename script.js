$(document).ready(function() {
    // Smooth scroll animation for categories
    $('.category-card').hide().fadeIn(1500);

    // Add to cart notification
    $('.add-to-cart').click(function() {
        let badge = $('.badge');
        let count = parseInt(badge.text());
        badge.text(count + 1);
        
        // Simple Alert or Toast
        alert("Product added to your gift box! 🎁");
    });

    // Navbar background change on scroll
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('shadow');
        } else {
            $('.navbar').removeClass('shadow');
        }
    });
});