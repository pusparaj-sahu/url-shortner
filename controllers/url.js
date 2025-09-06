const shortid=require("shortid")
const URL=require("../models/url")

async function handleCreateShortUrl(req,res){
    try {
        const shortId=shortid.generate()
        const body=req.body
        if(!body.url) return res.status(400).json({error:"url is required"})
        
        await URL.create({
            shortId:shortId,
            redirectURL:req.body.url,
            visitHistory:[]
        })
        
        return res.json({id:shortId})
    } catch (error) {
        console.error("Error creating short URL:", error)
        return res.status(500).json({error:"Internal server error"})
    }
}

async function handleGetAnalytics(req,res){
    try {
        const shortId = req.params.shortId
        const result = await URL.findOne({shortId})
        return res.json({
            totalClicks: result.visitHistory.length,
            analytics: result.visitHistory
        })
    } catch (error) {
        console.error("Error getting analytics:", error)
        return res.status(500).json({error:"Internal server error"})
    }
}

async function handleRedirect(req,res){
    try {
        const shortId = req.params.shortId
        const entry = await URL.findOneAndUpdate(
            {shortId},
            {
                $push: {
                    visitHistory: {
                        timestamp: Date.now()
                    }
                }
            }
        )
        
        if(!entry) {
            return res.status(404).json({error:"Short URL not found"})
        }
        
        res.redirect(entry.redirectURL)
    } catch (error) {
        console.error("Error redirecting:", error)
        return res.status(500).json({error:"Internal server error"})
    }
}

module.exports={
    handleCreateShortUrl,
    handleGetAnalytics,
    handleRedirect
}
