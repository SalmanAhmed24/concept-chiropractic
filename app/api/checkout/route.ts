import { NextResponse } from "next/server";
import Stripe from "stripe";
import { getProduct } from "@/data/products";

type CheckoutItem = { id: string; quantity: number };

export async function POST(request: Request) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured. Add STRIPE_SECRET_KEY to .env.local and restart the server.",
      },
      { status: 500 }
    );
  }

  let items: CheckoutItem[];
  let returnPath = "/shop";
  try {
    const body = await request.json();
    items = body.items;
    if (!Array.isArray(items) || items.length === 0) throw new Error();
    // Only accept a same-site relative path for the post-checkout return
    if (
      typeof body.returnPath === "string" &&
      /^\/[a-zA-Z0-9/_-]*$/.test(body.returnPath)
    ) {
      returnPath = body.returnPath;
    }
  } catch {
    return NextResponse.json(
      { error: "Invalid cart payload." },
      { status: 400 }
    );
  }

  // Prices come from the server-side catalog — the client only sends ids.
  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const item of items) {
    const product = getProduct(item.id);
    const quantity = Math.floor(item.quantity);
    if (!product || quantity < 1 || quantity > 99) {
      return NextResponse.json(
        { error: `Unknown product or invalid quantity: ${item.id}` },
        { status: 400 }
      );
    }
    lineItems.push({
      quantity,
      price_data: {
        currency: "usd",
        unit_amount: product.price * 100,
        product_data: {
          name: product.name,
          description: product.tagline,
          images: [product.image],
        },
      },
    });
  }

  try {
    const stripe = new Stripe(secretKey);
    const origin =
      request.headers.get("origin") ?? "http://localhost:3000";

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items: lineItems,
      success_url: `${origin}${returnPath}?checkout=success`,
      cancel_url: `${origin}${returnPath}?checkout=cancelled`,
      shipping_address_collection: { allowed_countries: ["US", "CA"] },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Stripe session creation failed.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
