$(document).ready(function(){
    $("#box").click(function(){
        let number = parseInt($(this).text(), 10);
        $(this).text(number + 1);
    });
});