import mongoose, { type Document } from "mongoose";

export interface ICourse extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  description: string;
  category: string;
  price: number;
  image: string;
  demoVideo: string;
  playlist: string;
  whatYouWillLearn: string[];
  batch: string;
  syllabus: string;
  isPublished: boolean;
  totalLectures: number;
  enrolledStudents: number;
  createdAt: Date;
  updatedAt: Date;
}

const courseSchema = new mongoose.Schema<ICourse>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      index: true,
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    image: {
      type: String,
      required: true,
      trim: true,
    },
    demoVideo: {
      type: String,
      required: true,
      trim: true,
    },
    playlist: {
      type: String,
      required: true,
      trim: true,
    },
    whatYouWillLearn: {
      type: [String],
      required: true,
      default: [],
    },
    batch: {
      type: String,
      required: true,
      trim: true,
    },
    syllabus: {
      type: String,
      required: true,
      trim: true,
    },
    isPublished: {
      type: Boolean,
      default: false,
      index: true,
    },
    totalLectures: {
      type: Number,
      default: 0,
      min: 0,
    },
    enrolledStudents: {
      type: Number,
      default: 0,
      min: 0,
    },
  },
  { timestamps: true }
);

const CourseModel = mongoose.model<ICourse>("Course", courseSchema);

export default CourseModel;
