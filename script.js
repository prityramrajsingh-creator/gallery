$(document).ready(function() {
  // Modal functionality
  $('.artwork').on('click', function() {
    const imgSrc = $(this).attr('src');
    const title = $(this).data('title');
    const artist = $(this).data('artist');
    const description = $(this).data('description');

    $('#modalImage').attr('src', imgSrc);
    $('#modalTitle').text(title);
    $('#modalArtist').text(artist);
    $('#modalDescription').text(description);

    $('#artModal').modal('show');
  });

  // Filter functionality
  $('.filter-btn').on('click', function() {
    const filter = $(this).data('filter');
    $('.gallery-item').show();

    if (filter !== 'all') {
      $('.gallery-item').each(function() {
        if (!$(this).data('category').includes(filter)) {
          $(this).hide();
        }
      });
    }
  });
});
