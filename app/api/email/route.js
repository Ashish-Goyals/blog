import connectDB from '../../../lib/config/db';
import EmailModel from '../../../lib/config/models/EmailModel';
import {NextResponse} from 'next/server';

const loadDb = async () => {
  await connectDB ();
};
loadDb ();

export async function POST (request) {
  try {
    const {email} = await request.json ();

    if (!email) {
      return NextResponse.json (
        {status: 400, message: 'Email is required'},
        {status: 400}
      );
    }

    // Check duplicate email
    const exists = await EmailModel.findOne ({email});
    if (exists) {
      return NextResponse.json (
        {status: 409, message: 'Email already subscribed'},
        {status: 409}
      );
    }

    await EmailModel.create ({email});

    return NextResponse.json (
      {status: 200, message: 'Email added successfully'},
      {status: 200}
    );
  } catch (error) {
    console.error ('Subscribe API Error:', error);
    return NextResponse.json (
      {status: 500, message: 'Internal Server Error'},
      {status: 500}
    );
  }
}

export async function GET (request) {
  try {
    // fetch all subscriptions sorted by newest first
    const subs = await EmailModel.find ().sort ({date: -1});
    return NextResponse.json ({subscriptions: subs}, {status: 200});
  } catch (error) {
    console.error ('Fetch subscriptions error:', error);
    return NextResponse.json (
      {status: 500, message: 'Internal Server Error'},
      {status: 500}
    );
  }
}
