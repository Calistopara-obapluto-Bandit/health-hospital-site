(function ($) {

  "use strict";

    // PRE LOADER - use modern event and add fallback timeout
    $(window).on('load', function(){
      $('.preloader').fadeOut(800);
    });
    // Fallback: hide preloader after 4s in case load event doesn't fire
    setTimeout(function(){
      $('.preloader').fadeOut(800);
    }, 4000);


    //Navigation Section
    $('.navbar-collapse a').on('click',function(){
      $(".navbar-collapse").collapse('hide');
    });


    // PARALLAX EFFECT
    $.stellar();  


    // SMOOTHSCROLL
    $(function() {
      $('.navbar-default a, #home a, footer a').on('click', function(event) {
        var $anchor = $(this);
        var target = $anchor.attr('href');
        if (!target || target === '#' || target.charAt(0) !== '#' || $(target).length === 0) {
          return;
        }
          $('html, body').stop().animate({
            scrollTop: $(target).offset().top - 49
          }, 1000);
            event.preventDefault();
      });
    });  


    // WOW ANIMATION
    new WOW({ mobile: false }).init();

})(jQuery);
