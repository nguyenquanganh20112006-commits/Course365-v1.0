import { useState, useEffect } from 'react'

const CourseFormEdit = ({ courseId, onCancel, onSuccess }) => {
    const [formData, setFormData] = useState({})
    const [isLoadingForm, setIsLoadingForm] = useState(true)
    const [loadError, setLoadError] = useState(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState(null)
    const [errors, setErrors] = useState({})

    useEffect(() => {
        const fetchCourse = async () => {
            setIsLoadingForm(true)
            try {
                const res = await fetch(`https://course365-api.onschoolbootcamp.edu.vn/courses/${courseId}`)
                const data = await res.json()
                setFormData(data)
                setIsLoadingForm(false)
            } catch (err) {
                setLoadError(err.message)
                setIsLoadingForm(false)
            }
        }
        fetchCourse()
    }, [courseId])

    if (isLoadingForm) return <p>Loading course…</p>

    if (loadError) return (
        <div>
            <p>{loadError}</p>
            <button onClick={onCancel}>Back to list</button>
        </div>
    )

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const validateForm = () => {
        const newErrors = {}
        if (!formData.title) newErrors.title = 'Tiêu đề không được để trống.'
        if (!formData.category) newErrors.category = 'Category không được để trống.'
        if (formData.price === '') newErrors.price = 'Giá không được để trống.'
        if (Number(formData.price) < 0) newErrors.price = 'Giá không được để âm.'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async () => {
        const isValid = validateForm()
        if (!isValid) return

        setIsSubmitting(true)
        setSubmitError(null)

        const courseData = {
            ...formData,
            description: formData.description || '',
            instructor: formData.instructor || '',
            rating: Number(formData.rating) || 0,
        }

        try {
            const res = await fetch(`https://course365-api.onschoolbootcamp.edu.vn/courses/${courseId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(courseData)
            })
            const data = await res.json()
            console.log('Updated:', data)
            setIsSubmitting(false)
            onSuccess()
        } catch (err) {
            setSubmitError(err.message)
            setIsSubmitting(false)
        }
    }

    return (
        <div>
            <h2>Edit Course</h2>
            {submitError && <p>{submitError}</p>}

            <label>Title</label>
            <input name="title" value={formData.title || ''} onChange={handleChange} />
            {errors.title && <p>{errors.title}</p>}

            <label>Category</label>
            <select name="category" value={formData.category || ''} onChange={handleChange}>
                <option value="">Select a category</option>
                <option value="development">Development</option>
                <option value="design">Design</option>
                <option value="data Science">Data Science</option>
                <option value="darketing">Marketing</option>
                <option value="business">Business</option>
            </select>
            {errors.category && <p>{errors.category}</p>}

            <label>Level</label>
            <select name="level" value={formData.level || ''} onChange={handleChange}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
            </select>

            <label>Price</label>
            <input name="price" value={formData.price || ''} onChange={handleChange} />
            {errors.price && <p>{errors.price}</p>}

            <label>Status</label>
            <select name="status" value={formData.status || ''} onChange={handleChange}>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
            </select>

            <button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? 'Saving…' : 'Save'}
            </button>
            <button onClick={onCancel}>Cancel</button>
        </div>
    )
}

export default CourseFormEdit