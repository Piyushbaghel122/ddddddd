import mongoose, { type Document } from "mongoose";

export interface IEnrolledCourse extends Document {
  userId: mongoose.Types.ObjectId;
  courseId: mongoose.Types.ObjectId;
  enrolledAt: Date;
}

const enrolledCourseSchema = new mongoose.Schema<IEnrolledCourse>(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    courseId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Course",
      required: true,
      index: true,
    },
    enrolledAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

enrolledCourseSchema.index({ userId: 1, courseId: 1 }, { unique: true });

const EnrolledCourseModel = mongoose.model<IEnrolledCourse>(
  "EnrolledCourse",
  enrolledCourseSchema
);

export default EnrolledCourseModel;
