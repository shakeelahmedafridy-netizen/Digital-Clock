const hoursElement = document.getElementById('hours');
const minutesElement = document.getElementById('minutes');
const secondsElement = document.getElementById('seconds');
const ampmElement = document.getElementById('ampm');
const dayNameElement = document.getElementById('day-name');
const monthNameElement = document.getElementById('month-name');
const dayNumElement = document.getElementById('day-num');
const yearElement = document.getElementById('year');

const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

function updateClock() {
    const now = new Date();

    // Get time components
    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    // Determine AM/PM and convert to 12-hour format
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; // the hour '0' should be '12'

    // Format time components to be always 2 digits
    const formattedHours = hours.toString().padStart(2, '0');
    const formattedMinutes = minutes.toString().padStart(2, '0');
    const formattedSeconds = seconds.toString().padStart(2, '0');

    // Update time elements
    hoursElement.textContent = formattedHours;
    minutesElement.textContent = formattedMinutes;
    secondsElement.textContent = formattedSeconds;
    ampmElement.textContent = ampm;

    // Get date components
    const dayName = days[now.getDay()];
    const monthName = months[now.getMonth()];
    const dayNum = now.getDate().toString().padStart(2, '0');
    const year = now.getFullYear();

    // Update date elements
    dayNameElement.textContent = dayName;
    monthNameElement.textContent = monthName;
    dayNumElement.textContent = dayNum;
    yearElement.textContent = year;
}

// Initial call to display immediately
updateClock();

// Update every second
setInterval(updateClock, 1000);

// Theme Toggle Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const themeIcon = themeToggleBtn.querySelector('.icon');
const themeText = themeToggleBtn.querySelector('.text');

// Check for saved theme preference
const savedTheme = localStorage.getItem('clock-theme');
if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    themeIcon.textContent = '🌙';
    themeText.textContent = 'Dark Mode';
}

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    
    if (document.body.classList.contains('light-mode')) {
        themeIcon.textContent = '🌙';
        themeText.textContent = 'Dark Mode';
        localStorage.setItem('clock-theme', 'light');
    } else {
        themeIcon.textContent = '☀️';
        themeText.textContent = 'Light Mode';
        localStorage.setItem('clock-theme', 'dark');
    }
});
