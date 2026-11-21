$("#content").load("pages/dashboard.html");

function nav(event) {
  event.preventDefault();
  $(this).attr('aria-current', 'page');
  $(this).closest("li").siblings().find("a").removeAttr('aria-current');
  var url = $(this).attr("href");
  $("#content").load(url);
}

$(document).on("click", "nav ul li a", nav);