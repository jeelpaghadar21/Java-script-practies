$(document).ready(function () {
  console.log("I am in a new file now");

  //Your jquery code here
  console.log("We are using jQuery");
  // jQuery Syntax looks like this
  // $('selector').action()

  //clicks on all the p elements.
  // $('p').click(); //click on p
  // $('p').click(function () {
  //     console.log('you clicked on p', this);
  //     //  $('#id').hide();
  //     //  $('.class').hide();
  // }); //do this when we click on p

  // $('p').dblclick(function () {
  //     console.log('you double clicked on p', this);
  //     //  $('#id').hide();
  //     //  $('.class').hide();
  // });
  // $('p').hover(function () {
  //     console.log('you hoverd on: ', this);
  //     //  $('#id').hide();
  //     //  $('.class').hide();
  // },
  // function (){

  //     console.log('Thanks for coming')
  // });

  // 1. Element selector 
  // $('p').click();

  // 2. Id selector 
  // $('#second').click();

  // 3. Class selector 
  // $('.odd').click();

  // other selectors
  // $('*').click() // clicks on all the elements
  // $('p.odd').click() // clicks on all the elements
  // $('p:first').click() // clicks on all the elements


  // demoing the on method
  $("p").on({
    click: function () {
      console.log("Thanks for clicking", this);
    },
    mouseleave: function () {
      console.log("mouseleave");
    },
  });

  // $('#wiki').hide(1000, function () {
  //     console.log("hidden");
  // })
  // $('#wiki').show(1000, function () {
  //     console.log("show");
  // })
  $("#but").click(function () {
    // $("#wiki").fadeOut(5000);
 

  //     fadeIn()
  // fadeOut()
  // fadeToggle()
  // fadeTo()

  // $('#wiki').slideUp(1000, function(){
  //     console.log('done');
  // })
  $('#wiki').slideDown(1000)
  $('#wiki').slideToggle(1000)
 });

  //$('#wiki').animate({
  //     opacity:0.3,
  //     height: '150px',
  //     width:'350px'

  // }, "fast")
  // $('#wiki').animate({ opacity: 0.3 }, 4000);
  // $('#wiki').animate({ opacity: 0.9 }, 1000);
  // $('#wiki').animate({ width: '350px' }, 12000);

  // $('#ta').val('setting it to harry');
  // $('#ta').html('setting it to harry');
  // $('#ta').html('setting it to harry3');
  // $('#inp').html('setting it to harry3');
  // $('#inp').val('setting it to harry3');
  // $('#inp').empty()
  // $('#wiki').empty()
  // $('#wiki').text('you are good')
  // $('#wiki').remove()

      $('#wiki').addClass('myclass')
  $('#wiki').addClass('myclass2')
  $('#wiki').removeClass('myclass2')
  $('#wiki').css('background-color', 'red')
  $('#wiki').css('background-color')

});