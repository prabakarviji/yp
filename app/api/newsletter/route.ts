import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function POST(request: Request) {
    try {
        const { name, email } = await request.json();

        // Validate input
        if (!name || !email) {
            return NextResponse.json(
                { error: 'Name and email are required' },
                { status: 400 }
            );
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { error: 'Invalid email format' },
                { status: 400 }
            );
        }

        // Insert into Supabase
        const { data, error } = await supabase
            .from('newsletter_subscribers')
            .insert([{ name, email }])
            .select();

        if (error) {
            // Check for duplicate email
            if (error.code === '23505') {
                return NextResponse.json(
                    { error: 'This email is already subscribed' },
                    { status: 409 }
                );
            }
            throw error;
        }

        return NextResponse.json(
            { message: 'Successfully subscribed!', data },
            { status: 201 }
        );
    } catch (error) {
        console.error('Newsletter subscription error:', error);
        return NextResponse.json(
            { error: 'Failed to subscribe. Please try again.' },
            { status: 500 }
        );
    }
}
