// apps/web/app/api/waitlist/route.ts
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const { email } = await request.json();

    // 1. Basic Server-side Validation
    if (!email || !email.includes("@")) {
      return NextResponse.json(
        { message: "Email tidak valid" },
        { status: 400 },
      );
    }

    // 2. Logic Simpan Data (Placeholder)
    // Di sini lo bisa konek ke Supabase, Resend API, atau Firebase.
    // Contoh logic: const { error } = await supabase.from('waitlist').insert({ email });

    console.log(`New trail seeker: ${email}`);

    // Simulasi delay biar kerasa 'processing'-nya
    await new Promise((resolve) => setTimeout(resolve, 1000));

    return NextResponse.json({ message: "Berhasil mengirim" }, { status: 200 });
  } catch (error) {
    return NextResponse.json(
      {
        message: `Server Error: ${
          error instanceof Error ? error.message : "Unknown error"
        }`,
      },
      { status: 500 },
    );
  }
}
