import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

export default async function handler(req, res) {
    if (req.method !== 'POST') {
        return res.status(405).json({
            error: 'Method not allowed'
        });
    }

    try {
        const { date, name, email } = req.body;

        if (!date || !name || !email) {
            return res.status(400).json({
                error: 'Date, name and email are required'
            });
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            return res.status(400).json({
                error: 'Invalid email address'
            });
        }

        const { data, error } = await supabase
            .from('bookings')
            .insert({
                booking_date: date,
                name: name,
                email: email
            })
            .select();

        if (error) {
            console.error('Supabase error:', error);

            return res.status(500).json({
                error: 'Failed to create booking'
            });
        }

        return res.status(201).json({
            success: true,
            booking: data[0]
        });

    } catch (error) {
        console.error('Server error:', error);

        return res.status(500).json({
            error: 'Internal server error'
        });
    }
}