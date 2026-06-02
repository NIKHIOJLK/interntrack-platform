const mongoose = require("mongoose");

const HackathonRecordSchema =
new mongoose.Schema(
{
    studentId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },

    hackathonName:{
        type:String,
        required:true
    },

    organizer:{
        type:String,
        required:true
    },

    position:{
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
"HackathonRecord",
HackathonRecordSchema
);