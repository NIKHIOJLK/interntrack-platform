const mongoose = require("mongoose");

const InternshipRecordSchema =
new mongoose.Schema(
{
    studentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    companyName:{
        type:String,
        required:true
    },

    role:{
        type:String,
        required:true
    },

    duration:{
        type:String,
        required:true
    },

    skillsLearned:{
        type:String,
        required:true
    },

    certificateLink:{
        type:String,
        required:true
    }
},
{
    timestamps:true
}
);

module.exports =
mongoose.model(
"InternshipRecord",
InternshipRecordSchema
);