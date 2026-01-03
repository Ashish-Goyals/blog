import {NextResponse} from 'next/server';
import connectDB from '@/lib/config/db';
import User from '@/lib/config/models/UserModel';
import {generateToken} from '@/lib/config/auth';

export async function POST (request) {
  try {
    await connectDB ();

    const {name, email, password, confirmPassword} = await request.json ();
    const normalizedEmail = (email || '').toLowerCase ().trim ();

    // Validation
    if (!name || !email || !password || !confirmPassword) {
      return NextResponse.json (
        {message: 'All fields are required'},
        {status: 400}
      );
    }

    if (password !== confirmPassword) {
      return NextResponse.json (
        {message: 'Passwords do not match'},
        {status: 400}
      );
    }

    if (password.length < 6) {
      return NextResponse.json (
        {message: 'Password must be at least 6 characters'},
        {status: 400}
      );
    }

    // Check if user already exists
    const existingUser = await User.findOne ({email: normalizedEmail});
    if (existingUser) {
      return NextResponse.json (
        {message: 'Email already registered'},
        {status: 409}
      );
    }

    // Create new user (password will be hashed automatically)
    const newUser = new User ({
      name: name.trim (),
      email: normalizedEmail,
      password,
      role: 'user',
    });

    await newUser.save ();

    // Generate token
    const token = generateToken (newUser._id.toString ());

    return NextResponse.json (
      {
        message: 'User registered successfully',
        token,
        user: {
          id: newUser._id.toString (),
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
        },
      },
      {status: 201}
    );
  } catch (error) {
    console.error ('Signup error:', error);
    // Duplicate key (email) error
    if (error && error.code === 11000) {
      return NextResponse.json (
        {message: 'Email already registered'},
        {status: 409}
      );
    }

    return NextResponse.json (
      {message: 'Server error during signup', error: error.message},
      {status: 500}
    );
  }
}
