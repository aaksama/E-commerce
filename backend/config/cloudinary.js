const cloudinary = require("cloudinary").v2;
const fs = require("fs");


cloudinary.config({ 
    cloud_name: process.env.CLOUDNAME_CLOUD_NAME, 
    api_key: process.env.CLOUDNAME_API_KEY,
    api_secret: process.env.CLOUDNAME_SECRET_KEY
});

async function uploadOnCloudinary(filePath) {
    try {
        const uploadResult = await cloudinary.uploader.upload(filePath);

       
        fs.unlinkSync(filePath);

        return uploadResult.secure_url;

    } catch (error) {

        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }

        throw new Error("Cloudinary Upload Failed");
    }
}

module.exports = uploadOnCloudinary;