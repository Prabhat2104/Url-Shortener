export const urlExists = async (req, res, next) => {
    const { url } = req.body;
    if (!url) return res.json({ success: false, message: "URL is required" })
    try {
        const response = await fetch(url, { method: 'HEAD' });
        if (!response.ok) {
            // Try GET if HEAD fails (some servers block HEAD)
            const getResponse = await fetch(url);
            if (!getResponse.ok) return res.json({ success: false, message: "URL does not exist" })
        }
        next();
    } catch (error) {
        return res.json({ success: false, message: "URL does not exist" })
    }
}