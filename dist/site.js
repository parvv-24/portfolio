const clock = document.querySelector('#clock');
const localTime = new Intl.DateTimeFormat('en-US', {
  timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit'
});
function showTime() {
  const now = new Date();
  clock.dateTime = now.toISOString();
  clock.textContent = localTime.format(now) + ' IST';
}
showTime();
setInterval(showTime, 15000);

// Keep a direct LinkedIn link when the native preview dialog isn't available.
const monitor = document.querySelector('.monitor');
const profile = document.querySelector('#profile-preview');
if (typeof profile.showModal === 'function') {
  monitor.setAttribute('aria-haspopup', 'dialog');
  monitor.setAttribute('aria-label', 'Enlarge Parv Shrivastava’s LinkedIn profile preview');
  monitor.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    profile.showModal();
  });
  profile.addEventListener('click', event => {
    if (event.target === profile) profile.close();
  });
}
