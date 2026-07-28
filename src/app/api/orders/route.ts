import { NextResponse } from "next/server";
import { isSupabaseConfigured } from "@/lib/supabase/client";

export async function POST(request: Request) {
  const body = await request.json();

  if (!isSupabaseConfigured()) {
    return NextResponse.json({ ok: true, demo: true, order: body });
  }

  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { items, ...orderData } = body;
    const { data: order, error } = await supabase
      .from("orders")
      .insert({
        order_number: orderData.order_number,
        user_id: user?.id ?? null,
        email: orderData.email || user?.email || "guest@bags.pk",
        phone: orderData.phone,
        full_name: orderData.full_name,
        address_line1: orderData.address_line1,
        address_line2: orderData.address_line2 || null,
        city: orderData.city,
        province: orderData.province || null,
        postal_code: orderData.postal_code || null,
        subtotal: orderData.subtotal,
        discount: orderData.discount,
        shipping: orderData.shipping,
        total: orderData.total,
        coupon_code: orderData.coupon_code,
        payment_method: orderData.payment_method,
        payment_status: orderData.payment_status || "pending",
        payment_reference: orderData.payment_reference || null,
        status: "pending",
        notes: orderData.notes || null,
      })
      .select()
      .single();

    if (error) {
      return NextResponse.json({ ok: true, demo: true, warning: error.message });
    }

    if (order && items?.length) {
      await supabase.from("order_items").insert(
        items.map((item: {
          product_id: string;
          product_name: string;
          product_slug: string;
          product_image: string | null;
          unit_price: number;
          quantity: number;
          total: number;
        }) => ({
          order_id: order.id,
          ...item,
        }))
      );
    }

    return NextResponse.json({ ok: true, order });
  } catch (e) {
    return NextResponse.json({
      ok: true,
      demo: true,
      warning: e instanceof Error ? e.message : "fallback",
    });
  }
}
