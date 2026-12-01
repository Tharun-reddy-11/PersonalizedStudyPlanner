import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardLayout from './layouts/DashboardLayout';

// Dashboard Views
import OverviewView from './pages/dashboard/OverviewView';
import AcademicProfileView from './pages/dashboard/AcademicProfileView';
import CoursesView from './pages/dashboard/CoursesView';
import SyllabusTopicsView from './pages/dashboard/SyllabusTopicsView';
import DiagnosticAssessmentView from './pages/dashboard/DiagnosticAssessmentView';
import WeakTopicsView from './pages/dashboard/WeakTopicsView';
import StudyPlanView from './pages/dashboard/StudyPlanView';
import StudyNotesView from './pages/dashboard/StudyNotesView';
import AdaptiveQuizView from './pages/dashboard/AdaptiveQuizView';
import QuizHistoryView from './pages/dashboard/QuizHistoryView';
import LearningProgressView from './pages/dashboard/LearningProgressView';
import StudyAssistantView from './pages/dashboard/StudyAssistantView';
import ProfileSettingsView from './pages/dashboard/ProfileSettingsView';

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Student Dashboard Protected Subroutes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<OverviewView />} />
            <Route path="profile" element={<AcademicProfileView />} />
            <Route path="courses" element={<CoursesView />} />
            <Route path="syllabus" element={<SyllabusTopicsView />} />
            <Route path="assessment" element={<DiagnosticAssessmentView />} />
            <Route path="weak-topics" element={<WeakTopicsView />} />
            <Route path="study-plan" element={<StudyPlanView />} />
            <Route path="notes" element={<StudyNotesView />} />
            <Route path="quiz" element={<AdaptiveQuizView />} />
            <Route path="quiz-history" element={<QuizHistoryView />} />
            <Route path="progress" element={<LearningProgressView />} />
            <Route path="assistant" element={<StudyAssistantView />} />
            <Route path="settings" element={<ProfileSettingsView />} />
          </Route>

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
