import CourseModel from "../models/courseModel.js";
import EnrolledCourseModel from "../models/enrolledCourseModel.js";
import LeaderboardModel from "../models/leaderboardModel.js";
import { getRedisClient } from "../db/redis.js";

type CourseInput = Record<string, unknown>;

const editableCourseFields = [
  "title",
  "description",
  "category",
  "price",
  "image",
  "demoVideo",
  "playlist",
  "whatYouWillLearn",
  "batch",
  "syllabus",
  "isPublished",
  "totalLectures",
] as const;

function pickCourseFields(input: CourseInput) {
  return Object.fromEntries(
    editableCourseFields
      .filter((field) => input[field] !== undefined)
      .map((field) => [field, input[field]])
  );
}

export function createCourse(userId: string, input: CourseInput) {
  return CourseModel.create({
    ...pickCourseFields(input),
    userId,
  });
}

export function getPublishedCourses() {
  return CourseModel.find({ isPublished: true })
    .sort({ createdAt: -1 })
    .lean();
}

export function getCourseById(courseId: string) {
  return CourseModel.findById(courseId).lean();
}

export function updateCourse(
  courseId: string,
  userId: string,
  input: CourseInput
) {
  return CourseModel.findOneAndUpdate(
    { _id: courseId, userId },
    { $set: pickCourseFields(input) },
    { new: true, runValidators: true }
  ).lean();
}

export function deleteCourse(courseId: string, userId: string) {
  return CourseModel.findOneAndDelete({ _id: courseId, userId }).lean();
}

export async function enrollInCourse(courseId: string, userId: string) {
  const course = await CourseModel.findOne({
    _id: courseId,
    isPublished: true,
  });

  if (!course) {
    return { status: "not_found" as const };
  }

  const existingEnrollment = await EnrolledCourseModel.findOne({
    courseId,
    userId,
  }).lean();

  if (existingEnrollment) {
    return {
      status: "already_enrolled" as const,
      enrollment: existingEnrollment,
    };
  }

  const enrollment = await EnrolledCourseModel.create({ courseId, userId });
  await CourseModel.updateOne(
    { _id: courseId },
    { $inc: { enrolledStudents: 1 } }
  );

  return {
    status: "enrolled" as const,
    enrollment,
  };
}

export function getEnrolledCourses(userId: string) {
  return EnrolledCourseModel.find({ userId })
    .populate("courseId")
    .sort({ enrolledAt: -1 })
    .lean();
}

const LEADERBOARD_KEY = "leaderboard:points";
const LEADERBOARD_USERS_KEY = "leaderboard:users";
const LEADERBOARD_CACHE_SECONDS = 300;

interface CachedLeaderboardEntry {
  _id: string;
  userId: string;
  name: string;
  avatar?: string;
  points: number;
}

async function getLeaderboardFromRedis() {
  const redis = getRedisClient();

  if (!redis) {
    return null;
  }

  const rankedMembers = await redis.zrevrange(
    LEADERBOARD_KEY,
    0,
    99,
    "WITHSCORES"
  );

  if (rankedMembers.length === 0) {
    return null;
  }

  const userIds = rankedMembers.filter((_, index) => index % 2 === 0);
  const profiles = await redis.hmget(LEADERBOARD_USERS_KEY, ...userIds);

  return userIds.flatMap((userId, index) => {
    const profile = profiles[index];

    if (!profile) {
      return [];
    }

    const parsed = JSON.parse(profile) as Omit<
      CachedLeaderboardEntry,
      "points"
    >;

    return [{
      ...parsed,
      points: Number(rankedMembers[index * 2 + 1]),
    }];
  });
}

async function cacheLeaderboard(entries: CachedLeaderboardEntry[]) {
  const redis = getRedisClient();

  if (!redis || entries.length === 0) {
    return;
  }

  const pipeline = redis.pipeline();
  pipeline.del(LEADERBOARD_KEY);
  pipeline.del(LEADERBOARD_USERS_KEY);

  for (const entry of entries) {
    pipeline.zadd(LEADERBOARD_KEY, entry.points, entry.userId);
    pipeline.hset(
      LEADERBOARD_USERS_KEY,
      entry.userId,
      JSON.stringify({
        _id: entry._id,
        userId: entry.userId,
        name: entry.name,
        avatar: entry.avatar ?? "",
      })
    );
  }

  pipeline.expire(LEADERBOARD_KEY, LEADERBOARD_CACHE_SECONDS);
  pipeline.expire(LEADERBOARD_USERS_KEY, LEADERBOARD_CACHE_SECONDS);
  await pipeline.exec();
}

export async function getLeaderboard() {
  try {
    const cachedLeaderboard = await getLeaderboardFromRedis();

    if (cachedLeaderboard) {
      return cachedLeaderboard;
    }
  } catch (error) {
    console.error("Redis leaderboard read failed:", error);
  }

  const leaderboard = await LeaderboardModel.find()
    .sort({ points: -1, createdAt: 1 })
    .limit(100)
    .lean();

  const serializedLeaderboard = leaderboard.map((entry) => ({
    _id: entry._id.toString(),
    userId: entry.userId.toString(),
    name: entry.name,
    avatar: entry.avatar,
    points: entry.points,
  }));

  try {
    await cacheLeaderboard(serializedLeaderboard);
  } catch (error) {
    console.error("Redis leaderboard cache failed:", error);
  }

  return serializedLeaderboard;
}
