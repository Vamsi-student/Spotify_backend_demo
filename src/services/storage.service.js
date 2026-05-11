const imagekit = require("@imagekit/nodejs");

const imageKitInstance = new imagekit({ 
    privateKey : process.env.IMAGEKIT_PRIVATE_KEY
});

async function uploadMusic(file){
    const result = await imageKitInstance.files.upload({
        file,
        fileName: `music_${Date.now()}`,
        folder: "spotify_music"
    });
    return result;
}

module.exports = { uploadMusic };