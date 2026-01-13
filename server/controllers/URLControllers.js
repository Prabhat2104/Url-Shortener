import User from "../models/user.model.js";
import URL from "../models/url.model.js";
import Redis from "ioredis";

const redis = new Redis();
// Use setnx to avoid resetting counter on every restart
// setnx returns 1 if key was set, 0 if it already existed
await redis.setnx("counter", 0);
export const generateShortUrl = async (req, res) => {
    try {
        const {url} = req.body;
        if(!url) return res.json({success: false, message: "URL is required"})
        const urlExists = await URL.findOne({longUrl: url});
        if(urlExists){
            return res.json({success: true, message: "URL generated successfully", originalurl: url, shorturl: `${process.env.BASE_URL}/${urlExists.shortUrl}` })
        }
        const baseUrl = process.env.BASE_URL;
        //const num = req.user.counter;
        const num = await redis.get("counter");
        await redis.set("counter", parseInt(num) + 1);
        //await User.findByIdAndUpdate(req.user._id, {counter: num + 1});
        const shortUrl = num;
        const newUrl = new URL({
            longUrl:url,
            shortUrl,
            createdBy: req.user._id,
        })
        await newUrl.save();
        res.json({ success: true, message: "URL generated successfully", originalurl: url, shorturl: `${baseUrl}/${shortUrl}` })
        // res.redirect(newUrl.longUrl);
    } catch (error) {
        return res.json({success: false, message: "Failed to generate URL", error: error.message})
    }
}