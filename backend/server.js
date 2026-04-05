const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/productivity")

const DataSchema = new mongoose.Schema({
    website: String,
    time: Number,
    category: String,
    date: { type: Date, default: Date.now }
})

const Data = mongoose.model("Data", DataSchema)

const productiveSites = [
    "github.com",
    "stackoverflow.com",
    "leetcode.com",
    "geeksforgeeks.org"
]

app.post("/track", async (req,res)=>{

    const {website, time} = req.body

    let category = "Unproductive"

    if(productiveSites.includes(website)){
        category = "Productive"
    }

    const data = new Data({
        website,
        time,
        category
    })

    await data.save()

    res.send("Saved")
})
app.get("/data", async (req,res)=>{

    const data = await Data.find()

    res.json(data)

})

app.get("/weekly-report", async (req,res)=>{

    const data = await Data.find()

    let productive = 0
    let unproductive = 0

    data.forEach(d=>{

        if(d.category === "Productive"){
            productive += d.time
        } else {
            unproductive += d.time
        }

    })

    res.json({
        productive,
        unproductive,
        total: productive + unproductive
    })

})
app.listen(5000, ()=>{
    console.log("Server running on port 5000")
})