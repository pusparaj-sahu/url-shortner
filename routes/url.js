const express=require("express")
const router=express.Router()
const {handleCreateShortUrl, handleGetAnalytics, handleRedirect}=require("../controllers/url")

router.post("/",handleCreateShortUrl)
router.get("/analytics/:shortId", handleGetAnalytics)
router.get("/:shortId", handleRedirect)

module.exports=router