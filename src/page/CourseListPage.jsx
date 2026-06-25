import { useState, useEffect } from 'react'
import CourseList from '../components/CourseList'
import CourseFormCreate from '../components/CourseFormCreate'
import CourseFormEdit from './CourseFormEdit'

const CourseListPage = () => {
    const [courses, setCourses] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)
    const [showForm, setShowForm] = useState(false)
    const [editCourse, setEditCourse] = useState(null)
    const [deletingId, setDeletingId] = useState(null)

    const fetchCourses = async () => {
        setIsLoading(true)
        setError(null)
        try {
            const res = await fetch('https://course365-api.onschoolbootcamp.edu.vn/courses/')
            const data = await res.json()
            setCourses(data)
            setIsLoading(false)
        } catch (err) {
            setError(err.message)
            setIsLoading(false)
        }
    }
    useEffect(() => {
        fetchCourses()
    }, [])

    const handleDelete = async (courseId) => {
        const confirmed = window.confirm('Bạn có chắc muốn xoá khoá học này?')
        if (!confirmed) return

        setDeletingId(courseId)

        try {
            await fetch(`https://course365-api.onschoolbootcamp.edu.vn/courses/${courseId}`, {
                method: 'DELETE'
            })
            setCourses(courses.filter(c => c.id !== courseId))
            setDeletingId(null)
            alert('Xoá thành công!')
        } catch (err) {
            setDeletingId(null)
            alert('Không xoá được, thử lại sau')
        }
    }

    return (
        <div>
            <h1>Courses</h1>

            <button onClick={() => setShowForm(true)}>+ Create Course</button>

            {showForm && (
                <CourseFormCreate
                    onCancel={() => setShowForm(false)}
                    onSuccess={() => {
                        fetchCourses()
                        setShowForm(false)
                    }}
                />
            )}

            {editCourse && (
                <CourseFormEdit
                    courseId={editCourse.id}
                    onCancel={() => setEditCourse(null)}
                    onSuccess={() => {
                        fetchCourses()
                        setEditCourse(null)
                    }}
                />
            )}

            {isLoading && <p>Loading courses…</p>}

            {error && (
                <div>
                    <p>{error}</p>
                    <button onClick={fetchCourses}>Retry</button>
                </div>
            )}

            {!isLoading && !error && courses.length === 0 && (
                <p>Không có course nào.</p>
            )}

            {!isLoading && !error && courses.length > 0 && (
                <CourseList courses={courses} onEdit={setEditCourse} onDelete={handleDelete} deletingId={deletingId} />
            )}
        </div>
    );
};

export default CourseListPage;