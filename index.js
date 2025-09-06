const express=require("express")
const path=require("path")
const app=express()
PORT=8000
const {connectDB}=require("./connect")
const urlRouter=require("./routes/url")

const dbConnectionURL="mongodb://localhost:27017/short-url"
connectDB(dbConnectionURL)
.then(()=>console.log("Connected to MongoDB"))
.catch((err)=>console.log(err))

// Middleware
app.use(express.json())
app.use(express.urlencoded({extended: false}))
app.use(express.static(path.join(__dirname, 'public')))

// Routes
app.use("/url",urlRouter)

// Serve the main page
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

app.listen(PORT,()=>console.log(`Server started at port:${PORT}`))