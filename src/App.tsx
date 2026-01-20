
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

// Import des Pages
import { HomePage } from './pages/HomePage'
import { LoginPage } from './pages/LoginPage'
import { AdminDashboard } from './pages/AdminDashboard'
import { TeacherDashboard } from './pages/TeacherDashboard'
import { ParentDashboard } from './pages/ParentDashboard'
import { StudentEnrollment } from './pages/StudentEnrollment'
import { MessagesPage } from './pages/MessagesPage'
import { VoiceNotifications } from './pages/VoiceNotifications'
import { AIAssistantPage } from './pages/AIAssistantPage'
import { StudentProfile } from './pages/StudentProfile'
import { StudentTable } from './pages/StudentTable'
import { ParentPayment } from './pages/ParentPayment'
import { StudentCardView } from './pages/StudentCardView'
import { ClassManagement } from './pages/ClassManagement'
import { SchedulePage } from './pages/SchedulePage'
import { AdminFinancial } from './pages/AdminFinancial'
import { TeacherManagement } from './pages/TeacherManagement'
import { ReportsPage } from './pages/ReportsPage'
import { TeacherGradesPage } from './pages/TeacherGradesPage'

import { TeacherClassPage } from './pages/TeacherClassPage';
import { TeacherStudentsPage } from './pages/TeacherStudentsPage';
import { TeacherMailPage } from './pages/TeacherMailPage';
import { TeacherSMSPage } from './pages/TeacherSMSPage';
import { TeacherSupportPage } from './pages/TeacherSupportPage';
import { ParentHistoryPage } from './pages/ParentHistoryPage';
import { ParentMailPage } from './pages/ParentMailPage';
import { ParentSMSPage } from './pages/ParentSMSPage';
import { ParentSupportPage } from './pages/ParentSupportPage';
import { ParentSchoolCardPage } from './pages/ParentSchoolCardPage';
import { ParentGradesPage } from './pages/ParentGradesPage';
import { ParentSchedulePage } from './pages/ParentSchedulePage';
// Pages Parent

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />

        {/* Admin Routes */}
        <Route path="/dashboard/admin" element={<AdminDashboard />} />
        <Route path="/dashboard/admin/enrollment" element={<StudentEnrollment />} />
         <Route path="/dashboard/admin/ai-assistant" element={<AIAssistantPage />} />
        <Route path="/dashboard/admin/voice" element={<VoiceNotifications />} />
        <Route path="/dashboard/admin/classes" element={<ClassManagement />} />
        <Route path="/dashboard/admin/schedule" element={<SchedulePage />} />
        <Route path="/dashboard/admin/student-card" element={<StudentCardView />} />
        <Route path="/dashboard/admin/student/:id" element={<StudentProfile />} />
        <Route path="/dashboard/admin/financial" element={<AdminFinancial />} />
        <Route path="/dashboard/admin/messages" element={<MessagesPage />} />
        <Route path="/dashboard/admin/teachers" element={<TeacherManagement />} />
        <Route path="/dashboard/admin/reports" element={<ReportsPage />} />
        <Route path="/dashboard/admin/students" element={<StudentTable />} />
        

        {/* Teacher Routes */}
        <Route path="/dashboard/teacher" element={<TeacherDashboard />} />
        <Route path="/dashboard/teacher/grades" element={<TeacherGradesPage />} />
        
        <Route path="/dashboard/teacher/schedule" element={<SchedulePage />} />
        <Route path="/dashboard/teacher/class" element={<TeacherClassPage />} />
        <Route path="/dashboard/teacher/students" element={<TeacherStudentsPage />} />
        <Route path="/dashboard/teacher/ai-assistant" element={<AIAssistantPage />} />
        <Route path="/dashboard/teacher/mail" element={<TeacherMailPage />} />
        <Route path="/dashboard/teacher/sms" element={<TeacherSMSPage />} />
        <Route path="/dashboard/teacher/support" element={<TeacherSupportPage />} />


        {/* Parent Routes */}
        <Route path="/dashboard/parent" element={<ParentDashboard />} />
        <Route path="/dashboard/parent/payment" element={<ParentPayment />} />
        <Route path="/dashboard/parent/school-card" element={<ParentSchoolCardPage />} />
        <Route path="/dashboard/parent/grades" element={<ParentGradesPage />} />
        <Route path="/dashboard/parent/history" element={<ParentHistoryPage />} />
        <Route path="/dashboard/parent/mail" element={<ParentMailPage />} />
        <Route path="/dashboard/parent/sms" element={<ParentSMSPage />} />
        <Route path="/dashboard/parent/schedule" element={<ParentSchedulePage />} />
        <Route path="/dashboard/parent/support" element={<ParentSupportPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  )
}