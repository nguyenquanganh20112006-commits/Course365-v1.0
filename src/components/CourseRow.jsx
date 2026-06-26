const getLevelBadge = (level) => {
    const map = {
        beginner: 'badge-beginner',
        intermediate: 'badge-intermediate',
        advanced: 'badge-advanced',
    }
    return map[level] || ''
}

const getStatusBadge = (status) => {
    const map = {
        published: 'badge-published',
        draft: 'badge-draft',
        archived: 'badge-archived',
    }
    return map[status] || ''
}

const CourseRow = ({ course, onEdit, onDelete, deletingId }) => {
    return (
        <tr>
            <td>
                <div style={{ fontWeight: '500' }}>{course.title}</div>
                <div style={{ fontSize: '12px', color: '#9ca3af' }}>ID: {course.id}</div>
            </td>
            <td>{course.category}</td>
            <td><span className={`badge ${getLevelBadge(course.level)}`}>{course.level}</span></td>
            <td>{course.price}</td>
            <td><span className={`badge ${getStatusBadge(course.status)}`}>{course.status}</span></td>
            <td>
                <button className="btn-edit" onClick={() => onEdit(course)}>Edit</button>
                <button className="btn-delete" onClick={() => onDelete(course.id)} disabled={deletingId === course.id}>
                    {deletingId === course.id ? 'Deleting…' : 'Delete'}
                </button>
            </td>
        </tr>
    );
};

export default CourseRow;