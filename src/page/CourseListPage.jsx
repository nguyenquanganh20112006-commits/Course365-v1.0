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
    const [searchText, setSearchText] = useState('')
    const [filterCategory, setFilterCategory] = useState('All')
    const [filterLevel, setFilterLevel] = useState('All')
    const [isAutoRefresh, setIsAutoRefresh] = useState(false)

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

    useEffect(() => {
        if (!isAutoRefresh) return

        const intervalId = setInterval(() => {
            console.log('Auto refresh at', new Date())
            fetchCourses()
        }, 30000)

        return () => clearInterval(intervalId)
    }, [isAutoRefresh])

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

    useEffect(() => {
        document.title = searchText ? `Search: ${searchText}` : 'Courses'
    }, [searchText])

    const filteredCourses = courses
        .filter(c => c.title.toLowerCase().includes(searchText.toLowerCase()))
        .filter(c => filterCategory === 'All' ? true : c.category === filterCategory)
        .filter(c => filterLevel === 'All' ? true : c.level === filterLevel)


    const totalCourses = courses.length
    const activeCourses = courses.filter(c => c.status === 'published').length
    const draftCourses = courses.filter(c => c.status === 'draft').length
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

            <input
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search courses..."
            />

            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                <option value="All">All</option>
                <option value="Design">Design</option>
                <option value="Programming">Programming</option>
                <option value="Marketing">Marketing</option>
                <option value="Data Science">Data Science</option>
                <option value="Business">Business</option>
            </select>

            <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)}>
                <option value="All">All</option>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
            </select>

            <div>
                <span>Total: {totalCourses}</span>
                <span>Active: {activeCourses}</span>
                <span>Draft: {draftCourses}</span>
            </div>

            <label>
                <input
                    type="checkbox"
                    checked={isAutoRefresh}
                    onChange={(e) => setIsAutoRefresh(e.target.checked)}
                />
                Auto Refresh (30s)
            </label>

            {!isLoading && !error && filteredCourses.length > 0 && (
                <CourseList courses={filteredCourses} onEdit={setEditCourse} onDelete={handleDelete} deletingId={deletingId} />
            )}

            {!isLoading && !error && filteredCourses.length === 0 && (
                <p>Không tìm thấy khóa học.</p>
            )}
        </div>
    );
};

export default CourseListPage;