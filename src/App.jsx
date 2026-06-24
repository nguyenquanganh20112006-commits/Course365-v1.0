import { useState } from 'react'
import Header from './components/Header'
import DashboardLayout from './components/DashboardLayout'
import CourseListPage from './page/CourseListPage'
import './App.css'

function App() {

  return (
    <DashboardLayout>
      <CourseListPage />
    </DashboardLayout>
  )
}

export default App
