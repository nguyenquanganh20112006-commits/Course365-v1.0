import CourseList from '../components/CourseList'
import courses from './coursesMock'

const CourseListPage = () => {
    return (
        <div>
            <h1>Courses</h1>
            <CourseList courses={courses} />
        </div>
    );
};

export default CourseListPage;