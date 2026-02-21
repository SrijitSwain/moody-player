const express = require('express')
const multer = require('multer');
const uploadFile = require('../service/storage.service');
const songModel = require("../models/song.model.js")
const router = express.Router();


const upload = multer({storage:multer.memoryStorage()})

router.post('/songs', upload.single("audio"), async (req, res) => {
    const fileData = await uploadFile(req.file);

    const song = await songModel.create({
        title: req.body.title,
        artist: req.body.artist,
        audio: fileData.url, // ✅ audio stored here
        mood: req.body.mood,
    });

    res.status(201).json({
        message: 'Song created successfully',
        song // ✅ return DB record
    });
});

router.get('/songs' , async(req,res)=>{
    const{mood} = req.query;

    const songs = await songModel.find({
        mood:mood

    })

    res.status(200).json({
        message:"Songs fetch successfully",
        songs
    })
})

module.exports = router