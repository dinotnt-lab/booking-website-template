let showCompleted = false;

async function getBookings() {
    const res = await fetch('./api/admin/bookings', {
        headers: {
            'Content-Type': 'application/json'
        }}
    )
    const resjs = await res.json()

    if (!resjs.success) {
        alert('Something went wrong')
        return
    }

    const bookings = resjs.bookings
    const table = document.getElementById('bookings')
    table.innerHTML = '<tr><th>Name</th><th>Date</th><th>Email</th><th></th><th></th></tr>'


    bookings.forEach(booking => {
        if (!showCompleted && booking.complete) {
            return
        }

        const row = document.createElement('tr')

        const name = document.createElement('td')
        name.innerText = booking.name
        row.appendChild(name)

        const date = document.createElement('td')
        date.innerText = booking.booking_date
        row.appendChild(date)

        const email = document.createElement('td')
        email.innerText = booking.email
        row.appendChild(email)

        const deleteb = document.createElement('button')
        deleteb.innerText = 'Delete'
        deleteb.onclick = () => deletebooking(booking.id)
        row.appendChild(deleteb)

        const complete = document.createElement('button')
        complete.innerText = 'Complete'
        complete.onclick = () => completebooking(booking.id)
        row.appendChild(complete)

        table.appendChild(row)
    });
}

function toggleCompleted() {
    const toggleButton = document.getElementById('toggleButton')
    showCompleted = !showCompleted
    toggleButton.innerText = showCompleted ? 'Hide Completed' : 'Show Completed'
    getBookings()
}

async function deletebooking(id) {
    const res = await fetch('./api/admin/deletebooking', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: id })
    });

    const resjs = await res.json()

    if (resjs.success) {
        getBookings()
    } else {
        alert('Failed to delete booking')
    }
}

async function completebooking(_id) {
    const res = await fetch('./api/admin/completebooking', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ id: _id })
    });

    const resjs = await res.json()

    if (resjs.success) {
        getBookings()
    } else {
        alert('Failed to mark booking as complete')
    }
}

getBookings()