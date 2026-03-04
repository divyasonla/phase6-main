const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const Feedback = require("./models/Feedback");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/feedbackDB")
.then(()=>console.log("MongoDB Connected"))
.catch(err=>console.log(err));

// POST Feedback
app.post("/feedback", async (req,res)=>{
    const { name, rating, comment } = req.body;

    const newFeedback = new Feedback({
        name,
        rating,
        comment
    });

    await newFeedback.save();
    res.send({message:"Feedback Saved"});
});

// GET Feedback
app.get("/feedback", async(req,res)=>{
    const data = await Feedback.find();
    res.json(data);
});

app.listen(3000,()=>{
    console.log("Server running on port 3000");
});
