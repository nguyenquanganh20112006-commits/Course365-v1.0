import { useState, useEffect } from 'react'
import CourseList from '../components/CourseList'
import CourseFormCreate from '../components/CourseFormCreate'
import CourseFormEdit from './CourseFormEdit'
import useCourses from '../hooks/useCourses'

const CourseListPage = () => {
    const { courses, isLoading, error, reloadCourses, deleteCourse, createCourse, updateCourse } = useCourses()

    const [showForm, setShowForm] = useState(false)
    const [editCourse, setEditCourse] = useState(null)
    const [deletingId, setDeletingId] = useState(null)
    const [searchText, setSearchText] = useState('')
    const [filterCategory, setFilterCategory] = useState('All')
    const [filterLevel, setFilterLevel] = useState('All')
    const [isAutoRefresh, setIsAutoRefresh] = useState(false)



    useEffect(() => {
        if (!isAutoRefresh) return

        const intervalId = setInterval(() => {
            console.log('Auto refresh at', new Date())
            reloadCourses()
        }, 30000)

        return () => clearInterval(intervalId)
    }, [isAutoRefresh])

    const handleDelete = async (courseId) => {
        const confirmed = window.confirm('Bạn có chắc muốn xoá khoá học này?')
        if (!confirmed) return

        setDeletingId(courseId)

        try {
            await deleteCourse(courseId)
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
            <div className="page-header">
                <div>
                    <h1 className="page-title">Courses</h1>
                    <p className="page-subtitle">Manage your educational content, track students, and analyze performance.</p>
                </div>
                <button className="btn-primary" onClick={() => setShowForm(true)}>+ Create Course</button>
            </div>


            {showForm && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <CourseFormCreate
                            onCancel={() => setShowForm(false)}
                            onSuccess={() => {
                                reloadCourses()
                                setShowForm(false)
                            }}
                            createCourse={createCourse}
                        />
                    </div>
                </div>
            )}

            {editCourse && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <CourseFormEdit
                            courseId={editCourse.id}
                            onCancel={() => setEditCourse(null)}
                            onSuccess={() => {
                                reloadCourses()
                                setEditCourse(null)
                            }}
                            updateCourse={updateCourse}
                        />
                    </div>
                </div>
            )}

            {isLoading && <p>Loading courses…</p>}

            {error && (
                <div>
                    <p>{error}</p>
                    <button onClick={reloadCourses}>Retry</button>
                </div>
            )}

            {!isLoading && !error && courses.length === 0 && (
                <p>Không có course nào.</p>
            )}
            <div className="filters-bar">
                <div className="filters-left">
                    <div className="search-wrapper">
                        <span>🔍</span>
                        <input
                            value={searchText}
                            onChange={(e) => setSearchText(e.target.value)}
                            placeholder="Search courses..."
                        />
                    </div>
                    <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                        <option value="All">All Status</option>
                        <option value="Design">Design</option>
                        <option value="Development">Development</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Data Science">Data Science</option>
                        <option value="Business">Business</option>
                    </select>
                    <select value={filterLevel} onChange={(e) => setFilterLevel(e.target.value)}>
                        <option value="All">All Levels</option>
                        <option value="beginner">Beginner</option>
                        <option value="intermediate">Intermediate</option>
                        <option value="advanced">Advanced</option>
                    </select>
                </div>
                <div className="filters-right">
                    <span className="stat-active">● {activeCourses} Active</span>
                    <span className="stat-draft">● {draftCourses} Draft</span>
                </div>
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