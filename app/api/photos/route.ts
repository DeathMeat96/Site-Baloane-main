import axios from 'axios';
import { NextResponse } from 'next/server';

const CLOUD_NAME = process.env.CLOUD_NAME;
const API_KEY = process.env.CLOUDINARY_API_KEY;
const API_SECRET = process.env.CLOUDINARY_API_SECRET;

// Ensure you're using the correct Cloudinary API URL and interpolation
const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/resources/image`;

export async function GET() {
  const folderName = 'pozebaloane'; // Corrected folder path
  const url = `${cloudinaryUrl}/upload`;  // Correct URL formatting

  const params = {
    max_results: 100, // Max number of images to fetch
    prefix: folderName, // Folder name where images are stored
  };

  // Prepare the basic authentication header (if needed)
  const authHeader = 'Basic ' + Buffer.from(`${API_KEY}:${API_SECRET}`).toString('base64');

  try {
    const response = await axios.get(url, {
      headers: {
        Authorization: authHeader, // Add the Authorization header (if needed)
      },
      params: params,
    });

    console.log("Cloudinary Response:", response.data); // Log the full response to see what's returned

    // Ensure response contains resources
    const images = response.data.resources?.map((item: any) => ({
      src: item.secure_url,
      width: item.width,
      height: item.height,
    })) || [];

    if (images.length === 0) {
      console.log('No images found in Cloudinary');
    }

    return NextResponse.json(images);
  } catch (error) {
    console.error('Error fetching images from Cloudinary', error);
    return NextResponse.json({ error: 'Failed to fetch images' });
  }
}
