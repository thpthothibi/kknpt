// Đặt URL /exec của biểu mẫu Apps Script chính thức của trường ở đây.
const formUrl = 'https://script.google.com/macros/s/AKfycbxOVr9LM4qXysnmvGQMO4oycJGW-HfP-vcCK9pHrXYbkFHKGRYKQLV5CPl_jLcHQM2tjA/exec';
const publicAppUrl = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;

if (publicAppUrl.test(formUrl)) {
  const formLink = document.getElementById('form-link');
  formLink.href = formUrl;
  formLink.hidden = false;
  document.getElementById('form-notice').hidden = true;
}
