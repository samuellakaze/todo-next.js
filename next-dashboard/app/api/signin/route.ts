import { NextResponse } from 'next/server';
import { queryOne } from '@/app/db';
import bcrypt from 'bcrypt';

export async function POST(request: Request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ message: 'Missing email or password' }, { status: 400 });
    }

    // Find user
    const user = await queryOne('SELECT * FROM userss WHERE email = $1', [email]);

    if (!user) {
      return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

    
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return NextResponse.json({ message: 'Invalid email or password' }, { status: 401 });
    }

    return NextResponse.json({ ok: true, email: user.email }, { status: 200 });
  } catch (err: any) {
    return NextResponse.json({ message: err?.message ?? 'Unknown error' }, { status: 500 });
  }
}