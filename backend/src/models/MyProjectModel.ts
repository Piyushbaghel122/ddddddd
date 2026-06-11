import mongoose , {Document} from "mongoose";

export interface IMyProfile extends Document{
     userId: mongoose.Types.ObjectId;
     projectTitle: string;
     Description: string;
     githubUrl: string;
     Demo: string;
     submit: string;
     viewProject: string;
    }

const MyProfileSchema = new mongoose.Schema<IMyProfile>({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref:"User",
        required: true,
    },
    projectTitle: {
        type: String,
        required: true
    },
    Description: {
        type: String,
        required: true
    },
    githubUrl: {
        type: String,
        required: true
    },
    Demo: {
        type: String,
        required: true
    },
    submit: {
        type: String,
        required: true
    },
    viewProject: {
        type: String,
        required: true
    }
    
});

MyProfileSchema.index({ userId: 1 });

const MyProfileModel = mongoose.model<IMyProfile>("MyProfile", MyProfileSchema);

export default MyProfileModel;
