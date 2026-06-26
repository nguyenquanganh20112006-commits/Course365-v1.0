import { useState, useEffect } from 'react'

const useCourses = () => {
    const [courses, setCourses] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)

    const fetchCourses = async () => {
        setIsLoading(true)
        setError(null)
        try {
            const res = await fetch('https://course365-api.onschoolbootcamp.edu.vn/courses/')
            const data = await res.json()
            setCourses(data)
        } catch (err) {
            setError(err.message)
        } finally {
            setIsLoading(false)
        }
    }

    useEffect(() => {
        fetchCourses()
    }, [])

    const createCourse = async (courseData) => {
        try {
            const res = await fetch('https://course365-api.onschoolbootcamp.edu.vn/courses/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            })
            const newCourse = await res.json()
            setCourses([...courses, newCourse])
        } catch (err) {
            throw err
        }
    }

    const updateCourse = async (id, courseData) => {
        try {
            const res = await fetch(`https://course365-api.onschoolbootcamp.edu.vn/courses/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            })
            const updated = await res.json()
            setCourses(courses.map(c => c.id === id ? updated : c))
        } catch (err) {
            throw err
        }
    }

    const deleteCourse = async (id) => {
        try {
            await fetch(`https://course365-api.onschoolbootcamp.edu.vn/courses/${id}`, {
                method: 'DELETE'
            })
            setCourses(courses.filter(c => c.id !== id))
        } catch (err) {
            throw err
        }
    }

    return {
        courses,
        isLoading,
        error,
        reloadCourses: fetchCourses,
        createCourse,
        updateCourse,
        deleteCourse
    }
}

export default useCourses