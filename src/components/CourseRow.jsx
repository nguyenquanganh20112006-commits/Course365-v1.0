const CourseRow = ({ course }) => {
    return (
        <tr>
            <td>
                <div>{course.title}</div>
            </td>
            <td>{course.category}</td>
            <td>{course.level}</td>
            <td>{course.price}</td>
            <td>{course.status}</td>
            <td>
                <button>Edit</button>
                <button>Delete</button>
            </td>
        </tr>
    );
};

export default CourseRow;