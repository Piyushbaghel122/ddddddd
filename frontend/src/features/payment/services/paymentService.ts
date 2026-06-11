import { apiClient } from "../../../shared/services/apiClient";
import type {
  BillingRecord,
  PurchasedCourse,
  Subscription,
} from "../types/payment";

interface EnrolledCourseResponse {
  enrollments: Array<{
    _id: string;
    enrolledAt: string;
    courseId: {
      _id: string;
      title: string;
      category: string;
      image: string;
      price: number;
    } | null;
  }>;
}

export const paymentService = {
  async getPurchasedCourses(): Promise<PurchasedCourse[]> {
    const response = await apiClient.get<EnrolledCourseResponse>(
      "/courses/enrolled/me"
    );

    return response.data.enrollments.flatMap((enrollment) => {
      if (!enrollment.courseId) {
        return [];
      }

      return [
        {
          id: enrollment.courseId._id,
          title: enrollment.courseId.title,
          category: enrollment.courseId.category,
          image: enrollment.courseId.image,
          price: enrollment.courseId.price,
          enrolledAt: enrollment.enrolledAt,
        },
      ];
    });
  },

  // These become API calls when the standalone payment service is mounted.
  async getSubscription(): Promise<Subscription | null> {
    return null;
  },

  async getBillingHistory(): Promise<BillingRecord[]> {
    return [];
  },
};
