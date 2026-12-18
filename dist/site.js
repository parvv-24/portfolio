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
