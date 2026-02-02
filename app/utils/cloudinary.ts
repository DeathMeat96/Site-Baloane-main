import axios from 'axios';

// Cloudinary Configuration
const CLOUD_NAME = process.env.CLOUD_NAME;
const API_KEY = process.env.CLOUDINARY_API_KEY;
const API_SECRET = process.env.CLOUDINARY_API_SECRET;

// Use backticks for string interpolation
const cloudinaryUrl = `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/resources/image`;

export const fetchCloudinaryImages = async (folderName: "pozebaloane") => {
  const url = `${cloudinaryUrl}/list`; // Correct string interpolation for URL

  // Cloudinary requires Base64 encoding of API_KEY and API_SECRET for basic authentication
  const auth = 'Basic ' + Buffer.from(`${API_KEY}:${API_SECRET}`).toString('base64'); // Correct template literals

  const params = {
    max_results: 100,  // The max number of images to fetch
    prefix: folderName, // Folder name (make sure it's the correct path in Cloudinary)
  };

  try {
    const response = await axios.get(url, {
      headers: {
        'Authorization': auth, // Add the auth header
      },
      params: params,
    });
    
    console.log(response.data);  // Log the response data to inspect
    return response.data.resources.map((item: any) => ({
      src: item.secure_url,
      width: item.width,
      height: item.height,
    }));
  } catch (error) {
    console.error("Error fetching images from Cloudinary", error);
    throw new Error('Failed to fetch images');
  }
};
