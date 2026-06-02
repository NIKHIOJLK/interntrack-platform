const express = require("express");

const HackathonRecord =
require("../models/HackathonRecord");

const auth =
require("../middleware/auth");

const router = express.Router();


// ADD HACKATHON

router.post(
"/add",
auth,
async(req,res)=>{

try{

const hackathon =
await HackathonRecord.create({

studentId:req.user.id,

hackathonName:
req.body.hackathonName,

organizer:
req.body.organizer,

position:
req.body.position,

certificateLink:
req.body.certificateLink

});

res.status(201).json(
hackathon
);

}
catch(error){

res.status(500).json({
message:error.message
});

}

}
);


// VIEW MY HACKATHONS

router.get(
"/my",
auth,
async(req,res)=>{

try{

const hackathons =
await HackathonRecord.find({

studentId:req.user.id

});

res.json(hackathons);

}
catch(error){

res.status(500).json({
message:error.message
});

}

}
);

module.exports = router;