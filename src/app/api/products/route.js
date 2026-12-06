import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET() {
  try {
    const { data: products, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;

    return NextResponse.json(products, { status: 200 });
  } catch (error) {
    console.log("GET API Error:", error);
    return NextResponse.json(
      { error: "Products fetch karne mein masla aaya", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const rawData = await request.json();

    // Data ko Supabase ke columns ke mutabiq theek karein
    const formattedData = {
      title: rawData.title,
      description: rawData.description,
      brand: rawData.brand,
      price: rawData.price,
      old_price: rawData.oldPrice,
      discount_badge: rawData.discountBadge,
      image_url: rawData.imageUrl,
      affiliate_url: rawData.affiliateUrl,
      category: rawData.category,
    };

    const { data: newProduct, error } = await supabase
      .from('products')
      .insert([formattedData])
      .select();

    if (error) throw error;

    return NextResponse.json(
      { message: "Product successfully add ho gaya!", product: newProduct },
      { status: 201 }
    );
  } catch (error) {
    console.log("POST API Error:", error);
    return NextResponse.json(
      { error: "Product save nahi ho saka", details: error.message },
      { status: 500 }
    );
  }
}