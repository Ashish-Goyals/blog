import { NextResponse } from "next/server";
import { writeFile, mkdir, unlink } from "fs/promises";
import connectDB from "../../../lib/config/db";
import Blog from "../../../lib/config/models/BlogModel";
import User from "../../../lib/config/models/UserModel";
import { verifyToken } from "@/lib/config/auth";

await connectDB();

export async function POST(request) {
  try {
    const formData = await request.formData();
    const timeStamp = Date.now();

    const image = formData.get('thumbnail');

    if (!image || !image.name) {
      return NextResponse.json({ message: 'No image provided' }, { status: 400 });
    }

    const imageByteData = await image.arrayBuffer();
    const buffer = Buffer.from(imageByteData);

    // Ensure uploads directory exists
    const uploadDir = './public/uploads';
    await mkdir(uploadDir, { recursive: true });

    const filePath = `${uploadDir}/${timeStamp}_${image.name}`;
    await writeFile(filePath, buffer);

    // Try to read auth token from Authorization header and resolve user
    let authorName = formData.get('author');
    let authorImg = formData.get('authorImg');
    let ownerId = null;
    try {
      const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
      if (authHeader && authHeader.startsWith('Bearer ')) {
        const token = authHeader.split(' ')[1];
        const decoded = verifyToken(token);
        if (decoded && decoded.userId) {
          const user = await User.findById(decoded.userId);
          if (user) {
            ownerId = user._id;
            authorName = user.name || authorName;
            // use user.profile or a default if not present
            authorImg = user.authorImg || authorImg;
          }
        }
      }
    } catch (e) {
      // ignore auth errors and fallback to provided form data
      console.log('Auth check failed (continuing with form data):', e?.message || e);
    }


    const blogData = {
      title: formData.get('title'),
      description: formData.get('description'),
      category: formData.get('category'),
      author: authorName,
      authorImg: authorImg,
      owner: ownerId,
      imageUrl: `/uploads/${timeStamp}_${image.name}`,
      createdAt: new Date()
    };

    const newBlog = await Blog.create(blogData);  // <-- SAVING DATA TO DB

    return NextResponse.json({
      message: "Blog stored successfully!",
      blog: newBlog,
    });

  } catch (error) {
    console.log("Error:", error);
    return NextResponse.json(
      { message: "Server Error", error },
      { status: 500 }
    );
  }
}

export async function PATCH(request) {
  try {
    const blogId = request.nextUrl.searchParams.get('id');
    if (!blogId) return NextResponse.json({ message: 'Missing blog id' }, { status: 400 });

    // Auth check
    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (err) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const user = await User.findById(decoded.userId);
    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 });

    const blog = await Blog.findById(blogId);
    if (!blog) return NextResponse.json({ message: 'Blog not found' }, { status: 404 });

    // allow owner or admin
    const isOwner = blog.owner && String(blog.owner) === String(user._id);
    if (!isOwner && user.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    const formData = await request.formData();

    // If new image uploaded, write file and remove old
    const newImage = formData.get('thumbnail');
    if (newImage && newImage.name) {
      const timeStamp = Date.now();
      const imageByteData = await newImage.arrayBuffer();
      const buffer = Buffer.from(imageByteData);
      const uploadDir = './public/uploads';
      await mkdir(uploadDir, { recursive: true });
      const filePath = `${uploadDir}/${timeStamp}_${newImage.name}`;
      await writeFile(filePath, buffer);

      // delete old image if present
      if (blog.imageUrl) {
        try {
          const oldPath = `.${blog.imageUrl}`; // imageUrl stored as /uploads/...
          await unlink(oldPath).catch(() => {});
        } catch (e) { /* ignore */ }
      }
      blog.imageUrl = `/uploads/${timeStamp}_${newImage.name}`;
    }

    // Update textual fields
    const title = formData.get('title');
    const description = formData.get('description');
    const category = formData.get('category');

    if (title) blog.title = title;
    if (description) blog.description = description;
    if (category) blog.category = category;
    blog.updatedAt = new Date();

    await blog.save();

    return NextResponse.json({ message: 'Blog updated', blog });
  } catch (error) {
    console.log('PATCH Error:', error);
    return NextResponse.json({ message: 'Server Error', error }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const blogId = request.nextUrl.searchParams.get('id');
    if (!blogId) return NextResponse.json({ message: 'Missing blog id' }, { status: 400 });

    const authHeader = request.headers.get('authorization') || request.headers.get('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }
    const token = authHeader.split(' ')[1];
    let decoded;
    try {
      decoded = verifyToken(token);
    } catch (err) {
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const user = await User.findById(decoded.userId);
    if (!user) return NextResponse.json({ message: 'User not found' }, { status: 404 });

    const blog = await Blog.findById(blogId);
    if (!blog) return NextResponse.json({ message: 'Blog not found' }, { status: 404 });

    // allow owner or admin
    const isOwnerDel = blog.owner && String(blog.owner) === String(user._id);
    if (!isOwnerDel && user.role !== 'admin') {
      return NextResponse.json({ message: 'Forbidden' }, { status: 403 });
    }

    // delete image file
    if (blog.imageUrl) {
      try {
        const filePath = `.${blog.imageUrl}`;
        await unlink(filePath).catch(() => {});
      } catch (e) { /* ignore */ }
    }

    await Blog.deleteOne({ _id: blogId });

    return NextResponse.json({ message: 'Blog deleted' });
  } catch (error) {
    console.log('DELETE Error:', error);
    return NextResponse.json({ message: 'Server Error', error }, { status: 500 });
  }
}

// export async function GET() {
//   try {
//     const blogs = await Blog.find().sort({ createdAt: -1 }); // Fetch all blogs sorted by creation date

//     return NextResponse.json({
//       message: "Blogs fetched successfully!",
//       blogs,
//     });

//   } catch (error) {
//     console.log("Error:", error);
//     return NextResponse.json(
//       { message: "Server Error", error },
//       { status: 500 }
//     );
//   }
// }   
 
// export async function GET(request) {
//   const blogId = request.nextUrl.searchParams.get("id");
//   try {
//     const blogs = await Blog.findById(blogId);
//      // Fetch blog by ID

//     if (!blog) {
//       return NextResponse.json({ message: "Blog not found" }, { status: 404 });
//     }

//     return NextResponse.json({
//       message: "Blog fetched successfully!",
//       blog,
//     });

//   } catch (error) {
//     console.log("Error:", error);
//     return NextResponse.json(
//       { message: "Server Error", error },
//       { status: 500 }
//     );
//   }
// } 
export async function GET(request) {
  const blogId = request?.nextUrl?.searchParams.get("id");

  try {
    if (blogId) {
      const blog = await Blog.findById(blogId); // Single blog fetch

      if (!blog) {
        return NextResponse.json({ message: "Blog not found" }, { status: 404 });
      }

      return NextResponse.json({
        message: "Blog fetched successfully!",
        blog,
      });
    }

    // Otherwise return all blogs
    const blogs = await Blog.find().sort({ createdAt: -1 });
    return NextResponse.json({
      message: "Blogs fetched successfully!",
      blogs,
    });

  } catch (error) {
    console.log("Error:", error);
    return NextResponse.json(
      { message: "Server Error", error },
      { status: 500 }
    );
  }
}

