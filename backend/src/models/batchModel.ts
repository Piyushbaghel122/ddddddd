import mongoose, { type Document } from "mongoose";

export interface IBatch extends Document {
  name: string;
  code: string;
  description?: string;
  instructor?: mongoose.Types.ObjectId;
  students: mongoose.Types.ObjectId[];
  startDate: Date;
  endDate: Date;
  schedule?: string;
  maxStudents: number;
  status: "upcoming" | "active" | "completed" | "cancelled";
}

const batchSchema = new mongoose.Schema<IBatch>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      minlength: 2,
      maxlength: 100,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      uppercase: true,
    },
    description: {
      type: String,
      trim: true,
      maxlength: 500,
    },
    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    students: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },
    ],
    startDate: {
      type: Date,
      required: true,
    },
    endDate: {
      type: Date,
      required: true,
    },
    schedule: {
      type: String,
      trim: true,
    },
    maxStudents: {
      type: Number,
      required: true,
      min: 1,
      default: 30,
    },
    status: {
      type: String,
      enum: ["upcoming", "active", "completed", "cancelled"],
      default: "upcoming",
    },
  },
  {
    timestamps: true,
  }
);

batchSchema.pre("validate", function () {
  if (this.startDate && this.endDate < this.startDate) {
    this.invalidate("endDate", "End date must be on or after the start date");
  }

  if (this.students.length > this.maxStudents) {
    this.invalidate("students", "Students cannot exceed the batch capacity");
  }
});

batchSchema.index({ code: 1 }, { unique: true });
batchSchema.index({ status: 1, startDate: 1 });
batchSchema.index({ instructor: 1 });

const BatchModel = mongoose.model<IBatch>("Batch", batchSchema);

export default BatchModel;
