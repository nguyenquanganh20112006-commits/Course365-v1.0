const CourseRow = ({ course, onEdit, onDelete, deletingId }) => {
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
                <button onClick={() => onDelete(course.id)} disabled={deletingId === course.id}>
                    {deletingId === course.id ? 'Deleting…' : 'Delete'}
                </button>
            </td>
        </tr>
    );
};

export default CourseRow;