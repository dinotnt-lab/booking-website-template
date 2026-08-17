import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({message: 'Method not allowed'});
    }

    const { id } = req.body;
    const bookingId = Number.parseInt(id, 10);

    if (!Number.isInteger(bookingId)) {
        return res.status(400).json({message: 'Invalid booking ID'});
    }

    try {
        const { data, error } = await supabase
            .from('bookings')
            .update({ complete: true })
            .eq('id', bookingId)
            .select();

        if (error) {
            throw error;
        }

        if (!data || data.length === 0) {
            return res.status(404).json({message: 'Booking not found'});
        }

        return res.status(200).json({
            success: true,
            message: 'Booking marked as complete successfully',
            booking: data[0]
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            message: 'Failed to mark booking as complete',
            error: error.message
        });
    }
}