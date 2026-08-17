import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    process.env.SUPABASE_URL,
    process.env.SUPABASE_SECRET_KEY
);

export default async function handler(req, res) {
    const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .order('booking_date', { ascending: true });

    if (error) {
        console.error('Supabase error:', error);

        return res.status(500).json({
            error: 'Failed to get bookings'
        });
    }

    return res.status(200).json({
        success: true,
        bookings: data
    });
}