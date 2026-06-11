import mongoose , { Document } from "mongoose";

export interface IProfessional extends Document {
    userId: mongoose.Types.ObjectId;
    professsion: string;
organization?: string;
  resume?: string;
  linkedin?: string;
  github?: string;
}

const profileSchema = new mongoose.Schema<IProfessional>({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    professsion: {
        type: String,
        enum: ["student" , "Deveplor" , "working Professional" ,"other"],
        default: "student",
    },
    organization: String,
    resume: String,
    linkedin: String,
    github:String,
} , {
    timestamps: true 
})

profileSchema.index({ userId: 1 }, { unique: true });

const ProfessionalModel = mongoose.model<IProfessional>(
  "Professional",
  profileSchema
);

export default ProfessionalModel;
