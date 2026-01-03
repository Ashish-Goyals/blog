import BlogPageClient from './BlogPageClient';

export default async function Page({params}) {
  const {id} = await params; // 🔥 important fix

  return <BlogPageClient id={id} />;
}

// Import client component AFTER default export to avoid RSC warnings
