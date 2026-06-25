import { useState } from 'react'

const CourseFormCreate = ( { onCancel } ) => {
    const [formData, setFormData] = useState({
        title: '',
        category: '',
        level: '',
        price: '',
        status: 'Active',
    })

    const [errors, setErrors] = useState({})

    const handleChange = (e) => {
        const { name, value } = e.target
        setFormData({ ...formData, [name]: value })
    }

    const validateForm = () => {
        const newErrors = {}
        if (!formData.title) newErrors.title = 'Tiêu đề không được để trống.'
        if (formData.price === '') newErrors.price = 'Giá không được để trống.'
        if (Number(formData.price) < 0) newErrors.price = 'Giá không được để âm'
        setErrors(newErrors)
        return Object.keys(newErrors).length === 0
    }

    const handleSubmit = () => {
        const isValid = validateForm()
        if (!isValid) return
        console.log(formData)
    }

    return (
        <div>
            <h2>Add New Course</h2>

            <label>Title</label>
            <input name="title" value={formData.title} onChange={handleChange} />
            {errors.title && <p>{errors.title}</p>}


            <label>Category</label>
            <select name="category" value={formData.category} onChange={handleChange}>
                <option value="">Select a category</option>
                <option value="Development">Development</option>
                <option value="Design">Design</option>
                <option value="Data Science">Data Science</option>
                <option value="Marketing">Marketing</option>
                <option value="Business">Business</option>
            </select>

            <label>Level</label>
            <select name="level" value={formData.level} onChange={handleChange}>
                <option value="Beginner">Beginner</option>
                <option value="Intermediate">Intermediate</option>
                <option value="Advanced">Advanced</option>
            </select>

            <label>Price</label>
            <input name="price" value={formData.price} onChange={handleChange} />
            {errors.price && <p>{errors.price}</p>}

            <label>Status</label>
            <select name="status" value={formData.status} onChange={handleChange}>
                <option value="Active">Active</option>
                <option value="Draft">Draft</option>
            </select>

            <button onClick={handleSubmit}>Save</button>
            <button onClick={onCancel}>Cancel</button>
        </div>
    )
};

export default CourseFormCreate;