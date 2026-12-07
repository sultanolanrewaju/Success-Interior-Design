import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import "dotenv/config";




// Configure Cloudinary with  credentials
cloudinary.config({
cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
api_key: process.env.CLOUDINARY_API_KEY,
api_secret: process.env.CLOUDINARY_API_SECRET
})



// Store file in memory temporarily as a Buffer
const storage = multer.memoryStorage();
 const upload = multer({ storage });
 export default upload;

 // Helper function to stream the buffer directly to Cloudinary
 export const uploadToCloudinary = (fileBuffer, folder = "products") => {
   return new Promise((resolve, reject) => {
     const stream = cloudinary.uploader.upload_stream(
       { folder },
       (error, result) => {
         if (error) return reject(error);
         resolve(result);
       }
     );
     stream.end(fileBuffer);
   });
 };
 







// import multer from "multer";
// import { CloudinaryStorage } from "multer-storage-cloudinary";
// import {v2 as cloudinary} from "cloudinary";
// import dotenv from "dotenv/config";

// // Configure Cloudinary with  credentials
// cloudinary.config({
// cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
// api_key: process.env.CLOUDINARY_API_KEY,
// api_secret: process.env.CLOUDINARY_API_SECRET
// })

// console.log(process.env.CLOUDINARY_API_KEY);

// // Set up storage and destination for the photo
// const storage = new CloudinaryStorage({
//     cloudinary: cloudinary,
//     params: {
//         folder: "uploads", // Specify the folder in Cloudinary where files will be stored
//         allowed_formats: ["jpg", "jpeg", "png", "webp","jfif"] // Specify allowed file formats
//     }
// });


// // Export the multer middleware for handling file uploads
//  const upload = multer({ storage: storage });
// export default upload;
