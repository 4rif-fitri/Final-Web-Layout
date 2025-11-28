 let currentYear;
    let currentMonth;
    const input = document.getElementById('datepicker-input');
    const calendar = document.getElementById('calendar');

    // Function to create the calendar
    function createCalendar(year, month) {
        currentYear = year;
        currentMonth = month;

        const date = new Date(year, month);
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const firstDay = date.getDay();

        // Clear previous calendar
        calendar.innerHTML = '';

        // Create header with navigation buttons
        const header = document.createElement('div');
        header.className = 'header';
        header.innerHTML = `
            <button class="nav-button" onclick="changeMonth(-1); event.stopPropagation();">&#9664;</button>
            <strong>${date.toLocaleString('default', { month: 'long' })} ${year}</strong>
            <button class="nav-button" onclick="changeMonth(1); event.stopPropagation();">&#9654;</button>
        `;
        calendar.appendChild(header);

        // Create day names
        const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        daysOfWeek.forEach(day => {
            const dayElement = document.createElement('div');
            dayElement.innerHTML = day;
            calendar.appendChild(dayElement);
        });

        // Create empty slots for the first week
        for (let i = 0; i < firstDay; i++) {
            const emptySlot = document.createElement('div');
            calendar.appendChild(emptySlot);
        }

        // Create day buttons
        for (let day = 1; day <= daysInMonth; day++) {
            const dayElement = document.createElement('div');
            dayElement.className = 'day';
            dayElement.innerHTML = day;
            dayElement.onclick = () => selectDate(day, month, year);
            calendar.appendChild(dayElement);
        }
    }

    // Change month function
    function changeMonth(direction) {
        currentMonth += direction;
        if (currentMonth < 0) {
            currentMonth = 11; // Move to December
            currentYear--;
        } else if (currentMonth > 11) {
            currentMonth = 0; // Move to January
            currentYear++;
        }
        createCalendar(currentYear, currentMonth); // Recreate calendar for the new month
    }

    // Function to select a date
    function selectDate(day, month, year) {
        const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        input.value = formattedDate;
        calendar.style.display = 'none'; // Hide calendar after selection
    }

    // Show calendar on input click
    input.onclick = function(event) {
        calendar.style.display = (calendar.style.display === 'block') ? 'none' : 'block';
        const today = new Date();
        if (calendar.style.display === 'block') {
            createCalendar(today.getFullYear(), today.getMonth());
            calendar.style.left = event.target.offsetLeft + 'px';
            calendar.style.top = (event.target.offsetTop + event.target.offsetHeight) + 'px';
        }
    };

    // Close calendar when clicking outside
    document.addEventListener('click', function(event) {
        if (!input.contains(event.target) && !calendar.contains(event.target)) {
            calendar.style.display = 'none';
        }
    });