async function setupDatePicker() {
    const form = document.getElementById('form');
    const loader = document.querySelector('.loader');
    const status = document.getElementById('status');

    flatpickr("#date", {
        dateFormat: "d-m-Y H:i",
        minDate: "today",
        enableTime: true,
        time_24hr: true,
        minuteIncrement: 15,
        disableMobile: true
    });

    loader.remove();
    form.style.display = 'block';
}


document.getElementById('bookButton').addEventListener('click', async () => {
    const date = document.getElementById('date').value.trim();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();

    const button = document.getElementById('bookButton');
    const status = document.getElementById('status');

    status.textContent = '';
    status.className = '';

    if (!date) {
        status.textContent = 'Please choose a date.';
        status.className = 'error';
        return;
    }

    if (!name) {
        status.textContent = 'Please enter your name.';
        status.className = 'error';
        return;
    }

    if (!email) {
        status.textContent = 'Please enter your email.';
        status.className = 'error';
        return;
    }

    if (!email.includes('@')) {
        status.textContent = 'Please enter a valid email address.';
        status.className = 'error';
        return;
    }

    button.disabled = true;
    button.textContent = 'Processing...';
    status.textContent = 'Processing your booking...';
    status.className = 'processing';

    try {
        const res = await fetch('/api/book', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                date,
                name,
                email
            })
        });

        const result = await res.json();

        if (!res.ok) {
            throw new Error(result.error || 'Booking failed');
        }

        status.textContent = 'Booking submitted successfully.';
        status.className = 'success';

        button.textContent = 'Book';
        button.disabled = false

    } catch (error) {
        console.error(error);

        status.textContent = error.message;
        status.className = 'error';

        button.disabled = false;
        button.textContent = 'Book';
    }
});

document.getElementById('icon').addEventListener('dblclick', () => {
    window.location.href = '/admin'
})

setupDatePicker();