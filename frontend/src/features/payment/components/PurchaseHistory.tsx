import type { PurchasedCourse } from "../types/payment";

interface PurchaseHistoryProps {
  courses: PurchasedCourse[];
}

export function PurchaseHistory({ courses }: PurchaseHistoryProps) {
  return (
    <section className="payment-panel purchase-panel">
      <div className="section-heading">
        <div>
          <span className="payment-kicker">Your library</span>
          <h2>Course purchase history</h2>
        </div>
        <span>{courses.length} courses bought</span>
      </div>

      {courses.length === 0 ? (
        <p className="empty-copy">Your purchased courses will appear here.</p>
      ) : (
        <div className="course-history-grid">
          {courses.map((course) => (
            <article className="history-course-card" key={course.id}>
              <div className="history-course-image">
                {course.image ? (
                  <img alt="" src={course.image} />
                ) : (
                  <span>{course.title.slice(0, 2).toUpperCase()}</span>
                )}
              </div>
              <div className="history-course-copy">
                <span>{course.category}</span>
                <h3>{course.title}</h3>
                <p>
                  Bought {new Date(course.enrolledAt).toLocaleDateString()}
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
