import mongoose from "mongoose";

const AuthorSchema = new mongoose.Schema(
    {
        name: {type : String , required : true , trim : true},
        country: {type : String, trim : true},
        birthYear: {type : Number}
},
{ timestamps : true }
);
export default mongoose.model("Author", AuthorSchema);