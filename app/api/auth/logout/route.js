import {NextResponse} from 'next/server';

export async function POST (request) {
  try {
    // Simply return success - client will clear the token from localStorage
    return NextResponse.json ({message: 'Logout successful'}, {status: 200});
  } catch (error) {
    console.error ('Logout error:', error);
    return NextResponse.json (
      {message: 'Server error during logout', error: error.message},
      {status: 500}
    );
  }
}
