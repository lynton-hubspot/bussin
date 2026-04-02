window.onscroll = function() {myFunction()};

function myFunction() {
  var winScroll = document.body.scrollTop || document.documentElement.scrollTop;
  var height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  var scrolled = (winScroll / height) * 100;
  document.getElementById("page-progress").style.height = scrolled + "%";
}

function setPosition() {
  const container = document.querySelector('.progress-container');
  const headerWidth = document.querySelector('.site-sidebar').clientWidth;

  if (headerWidth) {
    container.style.left = headerWidth + "px";
  } else {
    container.style.left = 0;
  }
}

window.themeUtility.multiEventListener([{'element': window, 'events': ['load','resize']}], setPosition)