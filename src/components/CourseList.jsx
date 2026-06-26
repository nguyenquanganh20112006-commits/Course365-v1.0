import CourseRow from './CourseRow'

const CourseList = ({ courses, onEdit, onDelete, deletingId }) => {
    return (
        <table className="course-table">
            <thead>
                <tr>
                    <th>Course Info</th>
                    <th>Category</th>
                    <th>Level</th>
                    <th>Price</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {courses.map(course => (
                    <CourseRow key={course.id} course={course} onEdit={onEdit} onDelete={onDelete} deletingId={deletingId} />
                ))}
            </tbody>
        </table>
    );
};

export default CourseList;