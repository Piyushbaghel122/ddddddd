import User from "../models/userModel.js";
import Profile from "../models/MyProjectModel.js";
import Batch from "../models/batchModel.js";
import ProfessionalModels from "../models/ProfesssionModels.js";

export async function getProfile(userId: string) {
  const [basicInfo, professional, batches, projects] = await Promise.all([
    User.findOne({ userId }).lean(),
    ProfessionalModels.findOne({ userId }).lean(),
    Batch.find({ students: userId }).sort({ startDate: -1 }).lean(),
    Profile.find({ userId }).sort({ _id: -1 }).lean(),
  ]);

  return {
    basicInfo,
    professional,
    batches,
    projects,
    stats: {
      batches: batches.length,
      projects: projects.length,
    },
  };
}

export async function updateBasicInfo(
  userId: string,
  details: Record<string, unknown>
) {
  const allowedFields = [
    "firstName",
    "lastName",
    "email",
    "contact",
    "role",
    "avatar",
    "dateOfBirth",
    "bio",
    "city",
    "state",
    "pincode",
    "country",
  ] as const;

  const update = Object.fromEntries(
    allowedFields
      .filter((field) => details[field] !== undefined)
      .map((field) => [field, details[field]])
  );

  return User.findOneAndUpdate(
    { userId },
    { $set: update, $setOnInsert: { userId } },
    { new: true, runValidators: true, upsert: true }
  ).lean();
}

export async function updateProfessionalInfo(
  userId: string,
  details: Record<string, unknown>
) {
  const allowedFields = [
    "professsion",
    "organization",
    "resume",
    "linkedin",
    "github",
  ] as const;

  const update = Object.fromEntries(
    allowedFields
      .filter((field) => details[field] !== undefined)
      .map((field) => [field, details[field]])
  );

  return ProfessionalModels.findOneAndUpdate(
    { userId },
    { $set: update, $setOnInsert: { userId } },
    { new: true, runValidators: true, upsert: true }
  ).lean();
}
