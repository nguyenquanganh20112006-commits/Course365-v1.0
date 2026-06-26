import { useState } from 'react'

const CourseFormCreate = ({ onCancel, onSuccess, createCourse }) => {
    const [formData, setFormData] = useState({
        title: '',
        category: '',
        level: 'beginner',
        price: '',
        status: 'published',
    })

    const [errors, setErrors] = useState({})
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitError, setSubmitError] = useState(null)

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const validateForm = () => {
        const newErrors = {}
        if (!formData.title) newErrors.title = 'Tiêu đề không được để trống.'
        if (!formData.category) newErrors.category = 'Category không được để trống.'
        if (formData.price === '') newErrors.price = 'Giá không được để trống.'
        if (Number(formData.price) < 0) newErrors.price = 'Giá không được để âm'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = async () => {
        const isValid = validateForm()
        if (!isValid) return

        setIsSubmitting(true)
        setSubmitError(null)

        try {
            await createCourse(formData)
            setIsSubmitting(false)
            onSuccess()
        } catch (err) {
            setSubmitError(err.message)
            setIsSubmitting(false)
        }
    }

    return (
        <div>
            <h2 className="form-title">Add New Course</h2>
            {submitError && <p className="form-error-global">{submitError}</p>}

            <div className="form-field">
                <label>Title</label>
                <input name="title" value={formData.title} onChange={handleChange} placeholder="Enter course title..." />
            </div>
            {errors.title && <p className="form-field-error">{errors.title}</p>}

            <div className="form-field">
                <label>Category</label>
                <select name="category" value={formData.category} onChange={handleChange}>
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
                <select name="level" value={formData.level} onChange={handleChange}>
                    <option value="beginner">Beginner</option>
                    <option value="intermediate">Intermediate</option>
                    <option value="advanced">Advanced</option>
                </select>
            </div>

            <div className="form-field">
                <label>Price</label>
                <input name="price" value={formData.price} onChange={handleChange} placeholder="0.00" />
            </div>
            {errors.price && <p className="form-field-error">{errors.price}</p>}

            <div className="form-field">
                <label>Status</label>
                <select name="status" value={formData.status} onChange={handleChange}>
                    <option value="published">Active</option>
                    <option value="draft">Draft</option>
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
};

export default CourseFormCreate;