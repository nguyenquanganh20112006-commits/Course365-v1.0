import CourseRow from './CourseRow'

const CourseList = ({ courses }) => {
    return (
        <table>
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
                    <CourseRow key={course.id} course={course} />
                ))}
            </tbody>
        </table>
    );
};

export default CourseList;