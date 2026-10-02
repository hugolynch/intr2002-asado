$("#nav").load("nav.html");
$("#content").load("dashboard.html");

$(document).on("click", "#nav a", nav);

function nav(event) {
    event.preventDefault();
    $(this).addClass("active");
    $(this).siblings().removeClass("active");

    const url = $(this).attr("href");
    $("#content").load(url);
}