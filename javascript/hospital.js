// First Carousel

$('.main-slider').slick({
  infinite:true,
  autoplay:true,
  speed: 500,
  initialSlide: 0,
  slidesToShow: 1,
  slidesToScroll: 1,
  arrows: false,
  fade: false,
  asNavFor: '.fs-slider'
});
$('.fs-slider').slick({
  slidesToShow: 3 ,
  slidesToScroll: 1,
  vertical: true,
  verticalScrolling: true,
  infinite:true,
  asNavFor: '.main-slider',
  dots: false,
  arrows:false,
  centerMode: true,
  focusOnSelect: true,
  responsive: [
    {breakpoint: 768,
      settings: {
        vertical: false,
        verticalScrolling: false,
      }
    }
  ]
});
$('a[data-slide]').click(function(e) {
  e.preventDefault();
  var slideno = $(this).data('slide');
  $('.fs-slider').slick('slickGoTo', slideno - 1);
});

// Doc Carousel

$('.doc-carousel').slick({
  slidesToShow:3,
  slidesToScroll:1,
  infinite:true,
  touchMove:false,
  autoplay:true,
  prevArrow: '<button class="slide-arrow prev-arrow"><i class="fa-solid fa-arrow-left"></i></button>',
  nextArrow: '<button class="slide-arrow next-arrow"><i class="fa-solid fa-arrow-right"></i></button>',
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      }
    }]
});

// Patent Carousel

$('.patient-carousel').slick({
  slidesToShow:1,
  slidesToScroll:1,
  infinite:true,
  touchMove:false,
  autoplay:true,
  prevArrow: '<button class="slide-arrow prev-arrow"><i class="fa-solid fa-arrow-left"></i></button>',
  nextArrow: '<button class="slide-arrow next-arrow"><i class="fa-solid fa-arrow-right"></i></button>',
});

// Our Carousel

$('.our-carousel').slick({
  infinite:true,
  slidesToShow:4,
  slidesToScroll:1,
  arrows: false,
  pauseOnHover:false,
  asNavFor: '.slider-nav',
  responsive: [
    {
      breakpoint: 992,
      settings: {
        slidesToShow: 3,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
      }
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow:1,
        slidesToScroll: 1,
      }
    }]
});
$('.slider-nav').slick({
  slidesToShow: 3,
  slidesToScroll: 1,
  asNavFor: '.our-carousel',
  dots: false,
  arrows:false,
  pauseOnHover:false,
  centerMode: true,
  focusOnSelect: true,
});
$('a[data-slide]').click(function(e) {
  e.preventDefault();
  var slideno = $(this).data('slide');
  $('.slider-nav').slick('slickGoTo', slideno - 1);
});