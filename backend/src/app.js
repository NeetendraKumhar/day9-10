const express=require("express")
const app=express()
const noteModels=require("./models/note.model")
const cors=require("cors")
const path=require("path")
app.use(cors())
app.use(express.json())
app.use(express.static("./public"))



app.post("/api/notes",async(req,res)=>{
    const {title,description}=req.body
    const note= await noteModels.create({
        title,description
    })
    res.status(201).json({
        message:"create succesful",
        note
    })
})

app.get("/api/notes",async(req,res)=>{
    const notes=await noteModels.find()
    res.status(200).json({
        message:"find succesful",
        notes
    })
})

app.delete("/api/notes/:id",async(req,res)=>{
    const id = req.params.id
    await noteModels.findByIdAndDelete(id)
    res.status(200).json({
        message:"note deleted"
    })
})

app.patch("/api/notes/:id",async(req,res)=>{
    const id=req.params.id
    const {description}=req.body
    await noteModels.findByIdAndUpdate(id,{description})
    res.status(200).json({
        message:"note update succesfully"
    })
})

app.use("*name",(req,res)=>{
    res.sendFile(path.join(__dirname,"..","/public/index.html"))
})

module.exports=app