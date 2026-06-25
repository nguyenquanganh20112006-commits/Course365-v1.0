const CourseRow = ({ course, onEdit, onDelete }) => {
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
                <button onClick={() => onEdit(course)}>Edit</button>
                <button onClick={() => onDelete(course.id)}>Delete</button>
            </td>
        </tr>
    );
};

export default CourseRow;