const express = require('express');
const app = express();
app.use(express.json());
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost: ${PORT}`);
});

let bookings = [];


// Create New Booking
app.post('/bookings',(req, res) =>{

    const { bookingId, movieName, customerName, ticketCount } = req.body; 

    const newBooking = {
        bookingId,
        movieName,
        customerName,
        ticketCount
    };

    bookings.push(newBooking);

    res.json({
        message: 'Booking added successfully',
        booking: newBooking
    });

});

// Get All Bookings
app.get('/bookings', (req, res) => {

    res.json(bookings);
});



// Get Booking by ID
app.get('/bookings/:id', (req, res) => {

    const id = parseInt(req.params.id);

    const booking = bookings.find(b => b.bookingId === id);

    if(!booking){
        return res.status(404).json({
             message: 'Booking not found' 
        });
    }
    res.json(booking);
});



// Update Booking
app.put('/bookings/:id', (req, res) =>{

    const id = parseInt(req.params.id);

    const booking = bookings.find(b => b.bookingId === id);

    if(!booking){
        return res.status(404).json({
             message: 'Booking not found' 
        });
    }

    const { movieName, customerName, ticketCount } = req.body;

    if(movieName) booking.movieName = movieName;
    if(customerName) booking.customerName = customerName;
    if(ticketCount) booking.ticketCount = ticketCount;

    res.json({
        message: 'Booking updated successfully',
        booking
    });
    
});


// Delete Booking
app.delete('/bookings/:id', (req, res) => {

    const id = parseInt(req.params.id);
    const index = bookings.findIndex(b => b.bookingId === id);

    if(index === -1){
        return res.status(404).json({
             message: 'Booking not found' 
        });
    }

    bookings.splice(index, 1);

    res.json ({
        message: 'Booking deleted successfully'
    });

});






