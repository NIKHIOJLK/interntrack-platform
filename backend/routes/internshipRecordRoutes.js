const express = require("express");

const InternshipRecord =
require("../models/InternshipRecord");

const auth =
require("../middleware/auth");

const router = express.Router();


// ADD INTERNSHIP

router.post(
"/add",
auth,
async(req,res)=>{

try{

const internship =
await InternshipRecord.create({

studentId:req.user.id,

companyName:
req.body.companyName,

role:
req.body.role,

duration:
req.body.duration,

skillsLearned:
req.body.skillsLearned,

certificateLink:
req.body.certificateLink

});

res.status(201).json(
internship
);

}
catch(error){

res.status(500).json({
message:error.message
});

}

}
);


// VIEW MY INTERNSHIPS

router.get(
"/my",
auth,
async(req,res)=>{

try{

const internships =
await InternshipRecord.find({

studentId:req.user.id

});

res.json(internships);

}
catch(error){

res.status(500).json({
message:error.message
});

}

}
);

module.exports = router;