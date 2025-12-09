// Simple interactions for resume site
$(function () {
  // Update footer year
  $('#year').text(new Date().getFullYear());

  // Handle contact form submit with a lightweight mock
  $('#contact-form').on('submit', function (event) {
    event.preventDefault();
    const name = $(this).find('input[name="name"]').val();
    $('#contact-status').text(`Thanks, ${name || 'friend'}! I will get back to you soon.`);
    this.reset();
  });

  // Set active nav based on current path
  const current = location.pathname.split('/').pop();
  $('.nav-link').each(function () {
    const href = $(this).attr('href');
    if (current === href) {
      $('.nav-link').removeClass('active');
      $(this).addClass('active');
    }
  });
});

