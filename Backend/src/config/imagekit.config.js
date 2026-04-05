const ImageKit= require("@imagekit/nodejs") ;

require("dotenv").config()


const client = new ImageKit({
    privateKey:process.env.IMAGE_KIT_PRIVATE_KEY,
    URLEndpoint:process.env.IMAGE_KIT_ENDPOINT_URL

    
})

module.exports = client;