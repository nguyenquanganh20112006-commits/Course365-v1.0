import { useState, useEffect } from 'react'

const CourseFormEdit = ({ courseId, onCancel, onSuccess, updateCourse }) => {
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
            await updateCourse(courseId, courseData)
            setIsSubmitting(false)
            onSuccess()
        } catch (err) {
            setSubmitError(err.message)
            setIsSubmitting(false)
        }
    }

    return (
        <div>
            <h2 className="form-title">Edit Course</h2>
            {submitError && <p className="form-error-global">{submitError}</p>}

            <div className="form-field">
                <label>Title</label>
                <input name="title" value={formData.title || ''} onChange={handleChange} />
            </div>
            {errors.title && <p className="form-field-error">{errors.title}</p>}

            <div className="form-field">
                <label>Category</label>
                <select name="category" value={formData.category || ''} onChange={handleChange}>
                    <option value="">Select a category</option>
                    <option value="development">Development</option>
                    <option value="design">Design</option>
                    <option value="data Science">Data Science</option>
                    <option value="marketing">Marketing</option>
                    <option value="business">Business</option>
                </select>
            </div>
            {errors.category && <p className="form-field-error">{errors.category}</p>}

            <div className="form-field">
                <label>Level</label>
                <select name="level" value={formData.level || ''} onChange={handleChange}>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                </select>
            </div>

            <div className="form-field">
                <label>Price</label>
                <input name="price" value={formData.price || ''} onChange={handleChange} />
            </div>
            {errors.price && <p className="form-field-error">{errors.price}</p>}

            <div className="form-field">
                <label>Status</label>
                <select name="status" value={formData.status || ''} onChange={handleChange}>
                    <option value="published">Active</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                </select>
            </div>

            <div className="form-actions">
                <button className="btn-save" onClick={handleSubmit} disabled={isSubmitting}>
                    {isSubmitting ? 'Saving…' : 'Save'}
                </button>
                <button className="btn-cancel" onClick={onCancel}>Cancel</button>
            </div>
        </div>
    )
}

export default CourseFormEdit