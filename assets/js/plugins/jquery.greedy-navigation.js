/*
* Greedy Navigation
*
* http://codepen.io/lukejacksonn/pen/PwmwWV
*
*/

var $nav = $('#site-nav');
var $btn = $('#site-nav button');
var $vlinks = $('#site-nav .visible-links');
var $hlinks = $('#site-nav .hidden-links');

var breaks = [];

function updateNav() {

  // Rebuild from scratch on every call: put every hidden link back in order, then
  // move links into the dropdown one at a time until the rest fit. Moving only one
  // link per resize left links stuck in the dropdown when the window grew in one
  // jump (a phone rotated to landscape, a maximised browser), and the old
  // recursion had no stopping point once every link was hidden.
  $hlinks.children().appendTo($vlinks);
  breaks = [];
  $btn.addClass('hidden');

  if($vlinks.width() > $nav.width()) {
    $btn.removeClass('hidden');
    var availableSpace = $nav.width() - $btn.width() - 30;
    var $movable = $vlinks.children('*:not(.masthead__menu-item--lg)');
    while($movable.length && $vlinks.width() > availableSpace) {
      // Record the width of the list, then move its last item to the dropdown
      breaks.push($vlinks.width());
      $movable.last().prependTo($hlinks);
      $movable = $movable.slice(0, -1);
    }
  }

  // Close the dropdown if nothing is left in it
  if(breaks.length < 1) {
    $hlinks.addClass('hidden');
    $btn.removeClass('close').attr('aria-expanded', 'false');
  }

  // Keep counter updated
  $btn.attr("count", breaks.length);

}

// Window listeners

$(window).resize(function() {
  updateNav();
});

$btn.on('click', function() {
  $hlinks.toggleClass('hidden');
  $(this).toggleClass('close');
});

updateNav();