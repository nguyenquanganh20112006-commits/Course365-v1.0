import { useState } from 'react'

const CourseFormCreate = ({ onCancel, onSuccess }) => {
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
            const res = await fetch('https://course365-api.onschoolbootcamp.edu.vn/courses/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            })
            const data = await res.json()
            console.log('Created:', data)
            setIsSubmitting(false)
            onSuccess()
        } catch (err) {
            setSubmitError(err.message)
            setIsSubmitting(false)
        }
    }

    return (
        <div>
            <h2>Add New Course</h2>
            {submitError && <p>{submitError}</p>}

            <label>Title</label>
            <input name="title" value={formData.title} onChange={handleChange} />
            {errors.title && <p>{errors.title}</p>}


            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select a category</option>
                <option value="development">Development</option>
                <option value="design">Design</option>
                <option value="data Science">Data Science</option>
                <option value="marketing">Marketing</option>
                <option value="business">Business</option>
            </select>

            <label>Level</label>
            <select name="level" value={formData.level} onChange={handleChange}>
                <option value="beginner">Beginner</option>
                <option value="intermediate">Intermediate</option>
                <option value="advanced">Advanced</option>
            </select>

            <label>Price</label>
            <input name="price" value={formData.price} onChange={handleChange} />
            {errors.price && <p>{errors.price}</p>}

            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="draft">Draft</option>
            </select>

            <button onClick={handleSubmit} disabled={isSubmitting}>
                {isSubmitting ? 'Saving…' : 'Save'}
            </button>
            <button onClick={onCancel}>Cancel</button>
        </div>
    )
};

export default CourseFormCreate;