$(document).ready(function() {
    $('#close-details').on('click', function(e) {
        e.stopPropagation(); 
        e.preventDefault();
    });
    $('#game-details-content').on('click', function(e) {
        e.stopPropagation(); 
    });
});

function toggleDetails(){
    $('#game-details').toggle();
}