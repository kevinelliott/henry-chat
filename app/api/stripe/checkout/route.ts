import { NextRequest, NextResponse } from 'next/server'
import Stripe from 'stripe'
import { createSupabaseServerClient } from '@/lib/supabase-server'

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-01-27.acacia' })

const PRICES = {
  pro: process.env.STRIPE_PRICE_PRO!,
  growth: process.env.STRIPE_PRICE_GROWTH!,
}

export async function POST(req: NextRequest) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { plan } = await req.json()
  const price = PRICES[plan as keyof typeof PRICES]
  if (!price) return NextResponse.json({ error: 'Invalid plan' }, { status: 400 })

  const session = await stripe.checkout.sessions.create({
    mode: 'subscription',
    payment_method_types: ['card'],
    line_items: [{ price, quantity: 1 }],
    success_url: `${req.nextUrl.origin}/dashboard/settings?success=1`,
    cancel_url: `${req.nextUrl.origin}/dashboard/settings`,
    metadata: { user_id: user.id, plan },
    customer_email: user.email,
  })

  return NextResponse.json({ url: session.url })
}
