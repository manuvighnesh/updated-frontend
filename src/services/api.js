// // src/services/api.js - UPDATED
// import { API_BASE, API_ENDPOINTS, ERROR_MESSAGES } from './apiConstants';

// // Helper function for error handling
// const handleResponse = async (response) => {
//   if (!response.ok) {
//     const error = await response.text();
//     throw new Error(error || ERROR_MESSAGES.SERVER_ERROR);
//   }
//   return response.json();
// };

// export const api = {
//   // Health check
//   healthCheck: async () => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.HEALTH}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // Auth - Signup
//   signup: async (userData) => {
//     try {
//       const formData = new FormData();
//       Object.keys(userData).forEach(key => {
//         formData.append(key, userData[key]);
//       });
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SIGNUP}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // Auth - Login
//   login: async (email, password) => {
//     try {
//       const formData = new FormData();
//       formData.append('email', email);
//       formData.append('password', password);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.LOGIN}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // Update Profile
//   updateProfile: async (userId, profileData) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       Object.keys(profileData).forEach(key => {
//         if (profileData[key] !== undefined) {
//           formData.append(key, profileData[key]);
//         }
//       });
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.UPDATE_PROFILE}/${userId}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // Interactive Quiz
//   generateInteractiveQuiz: async (userId, documentId, topic, numQuestions, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('num_questions', numQuestions.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QUIZ}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // Submit Quiz Answers
//   submitQuiz: async (userId, quizId, userAnswers, timeTaken) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('quiz_id', quizId);
//       formData.append('user_answers', JSON.stringify(userAnswers));
//       formData.append('time_taken', timeTaken.toString());
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUBMIT_QUIZ}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // Keep existing methods for backward compatibility
//   uploadPDF: async (file) => {
//     try {
//       const formData = new FormData();
//       formData.append('file', file);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.UPLOAD}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateFlashcards: async (documentId, topic, count, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('count', count.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.FLASHCARDS}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateSummary: async (documentId, style, target) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('style', style);
//       formData.append('target', target);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUMMARY}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateNotes: async (documentId, depth, formatType, topic) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('depth', depth);
//       formData.append('format_type', formatType);
//       if (topic) formData.append('topic', topic);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.NOTES}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   askQuestion: async (documentId, question) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('question', question);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QA}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   learnTopic: async (topic, level) => {
//     try {
//       const dummyDocumentId = "dummy_topic_learning_id";
//       const formData = new FormData();
//       formData.append('document_id', dummyDocumentId);
//       formData.append('topic', topic);
//       formData.append('level', level);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.TOPIC_LEARNING}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },
// };

// export default api;







// // frontend/src/services/api.js - UPDATED
// import { API_BASE, API_ENDPOINTS, ERROR_MESSAGES } from './apiConstants';

// const handleResponse = async (response) => {
//   if (!response.ok) {
//     const error = await response.text();
//     throw new Error(error || ERROR_MESSAGES.SERVER_ERROR);
//   }
//   return response.json();
// };

// export const api = {
//   // Health check
//   healthCheck: async () => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.HEALTH}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // Auth
//   signup: async (userData) => {
//     try {
//       const formData = new FormData();
//       Object.keys(userData).forEach(key => {
//         formData.append(key, userData[key]);
//       });
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SIGNUP}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   login: async (email, password) => {
//     try {
//       const formData = new FormData();
//       formData.append('email', email);
//       formData.append('password', password);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.LOGIN}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== COURSE RECOMMENDATIONS ==========
//   generateCourseRecommendations: async (userId) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
      
//       const response = await fetch(`${API_BASE}/generate-recommendations`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseRecommendations: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/get-recommendations/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   enrollCourse: async (userId, courseId, courseTitle) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('course_id', courseId);
//       formData.append('course_title', courseTitle);
      
//       const response = await fetch(`${API_BASE}/enroll-course`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateCourseProgress: async (userId, courseId, progress, quizScore = null, timeSpent = 0) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('course_id', courseId);
//       formData.append('progress', progress.toString());
//       if (quizScore !== null) formData.append('quiz_score', quizScore.toString());
//       formData.append('time_spent', timeSpent.toString());
      
//       const response = await fetch(`${API_BASE}/update-course-progress`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseProgress: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/course-progress/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   browseCourses: async (search = '', difficulty = 'all', minRating = 0, limit = 20) => {
//     try {
//       const params = new URLSearchParams({
//         search,
//         difficulty,
//         min_rating: minRating.toString(),
//         limit: limit.toString()
//       });
      
//       const response = await fetch(`${API_BASE}/browse-courses?${params}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getSimilarCourses: async (courseTitle, limit = 5) => {
//     try {
//       const response = await fetch(`${API_BASE}/similar-courses/${courseTitle}?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getAllCourses: async (limit = 50) => {
//     try {
//       const response = await fetch(`${API_BASE}/all-courses?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== DASHBOARD & PROGRESS ==========
//   getDashboardData: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/dashboard/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getProgressHistory: async (userId, days = 30) => {
//     try {
//       const response = await fetch(`${API_BASE}/progress-history/${userId}?days=${days}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getUserCourses: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user-courses/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseStats: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/course-stats/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== EXISTING LEARNING FUNCTIONS ==========
//   uploadPDF: async (file) => {
//     try {
//       const formData = new FormData();
//       formData.append('file', file);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.UPLOAD}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateFlashcards: async (documentId, topic, count, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('count', count.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.FLASHCARDS}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateInteractiveQuiz: async (userId, documentId, topic, numQuestions, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('num_questions', numQuestions.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QUIZ}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   submitQuiz: async (userId, quizId, userAnswers, timeTaken) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('quiz_id', quizId);
//       formData.append('user_answers', JSON.stringify(userAnswers));
//       formData.append('time_taken', timeTaken.toString());
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUBMIT_QUIZ}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateSummary: async (documentId, style, target) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('style', style);
//       formData.append('target', target);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUMMARY}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateNotes: async (documentId, depth, formatType, topic) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('depth', depth);
//       formData.append('format_type', formatType);
//       if (topic) formData.append('topic', topic);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.NOTES}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   askQuestion: async (documentId, question) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('question', question);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QA}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   learnTopic: async (topic, level) => {
//     try {
//       const dummyDocumentId = "dummy_topic_learning_id";
//       const formData = new FormData();
//       formData.append('document_id', dummyDocumentId);
//       formData.append('topic', topic);
//       formData.append('level', level);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.TOPIC_LEARNING}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   }
// };

// export default api;


// import { API_BASE, API_ENDPOINTS, ERROR_MESSAGES } from './apiConstants';

// const handleResponse = async (response) => {
//   if (!response.ok) {
//     const error = await response.text();
//     throw new Error(error || ERROR_MESSAGES.SERVER_ERROR);
//   }
//   return response.json();
// };

// export const api = {
//   // ========== HEALTH CHECK ==========
//   healthCheck: async () => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.HEALTH}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== AUTHENTICATION ==========
//   signup: async (userData) => {
//     try {
//       const formData = new FormData();
//       Object.keys(userData).forEach(key => {
//         formData.append(key, userData[key]);
//       });
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SIGNUP}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   login: async (email, password) => {
//     try {
//       const formData = new FormData();
//       formData.append('email', email);
//       formData.append('password', password);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.LOGIN}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== USER PROFILE ==========
//   getUser: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateProfile: async (userId, profileData) => {
//     try {
//       const formData = new FormData();
//       Object.keys(profileData).forEach(key => {
//         if (profileData[key] !== undefined && profileData[key] !== null) {
//           formData.append(key, profileData[key]);
//         }
//       });
      
//       const response = await fetch(`${API_BASE}/update-profile/${userId}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateUserInterests: async (userId, interests) => {
//     try {
//       const formData = new FormData();
//       formData.append('interests', interests);
      
//       const response = await fetch(`${API_BASE}/update-interests/${userId}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== DASHBOARD & PROGRESS ==========
//   getDashboardData: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/dashboard/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       console.error('Dashboard error:', error);
//       // Return mock data if backend fails
//       return {
//         success: true,
//         user: {
//           id: userId,
//           name: "Demo User",
//           points: 150,
//           streak_days: 5,
//           level: "Intermediate",
//           interests: ["programming", "technology", "machine learning"],
//           experience_level: "intermediate"
//         },
//         quiz_stats: {
//           total_quizzes: 8,
//           average_score: 75.5,
//           best_score: 95,
//           quizzes_today: 1
//         },
//         course_stats: {
//           total_courses: 3,
//           completed_courses: 1,
//           in_progress_courses: 2,
//           average_progress: 45.5,
//           total_learning_time: 360,
//           enrolled_courses: ["Python Basics", "Machine Learning", "Web Development"]
//         },
//         learning_activity: {
//           total_activities: 15,
//           weekly_activities: 7,
//           recent_activities: [
//             { feature: "quiz", topic: "Python", created_at: new Date().toISOString() },
//             { feature: "flashcards", topic: "ML Basics", created_at: new Date().toISOString() }
//           ]
//         },
//         achievements: {
//           quizzes_completed: true,
//           courses_completed: false,
//           streak_7_days: false,
//           streak_30_days: false,
//           perfect_quiz: true,
//           course_master: false,
//           weekly_learner: true
//         }
//       };
//     }
//   },

//   getProgressHistory: async (userId, days = 30) => {
//     try {
//       const response = await fetch(`${API_BASE}/progress-history/${userId}?days=${days}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== COURSE RECOMMENDATIONS ==========
//   generateCourseRecommendations: async (userId) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
      
//       const response = await fetch(`${API_BASE}/generate-recommendations`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseRecommendations: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/get-recommendations/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       console.error('Course recommendations error:', error);
//       // Return mock recommendations if backend fails
//       return {
//         success: true,
//         recommendations: [
//           {
//             course_id: 1,
//             title: "Introduction to Python Programming",
//             university: "University of Michigan",
//             difficulty: "Beginner",
//             rating: 4.8,
//             match_score: 0.95,
//             description: "Learn Python programming fundamentals for beginners.",
//             skills: "Python, Programming, Computer Science",
//             url: "#",
//             enrolled: false
//           },
//           {
//             course_id: 2,
//             title: "Machine Learning Fundamentals",
//             university: "Stanford University",
//             difficulty: "Intermediate",
//             rating: 4.7,
//             match_score: 0.88,
//             description: "Introduction to machine learning concepts and algorithms.",
//             skills: "Machine Learning, Python, Statistics",
//             url: "#",
//             enrolled: false
//           },
//           {
//             course_id: 3,
//             title: "Web Development Bootcamp",
//             university: "MIT",
//             difficulty: "Beginner",
//             rating: 4.6,
//             match_score: 0.82,
//             description: "Build modern web applications from scratch.",
//             skills: "HTML, CSS, JavaScript, React",
//             url: "#",
//             enrolled: true,
//             progress: 45
//           }
//         ],
//         count: 3,
//         source: "offline_mode"
//       };
//     }
//   },

//   enrollCourse: async (userId, courseId, courseTitle) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('course_id', courseId);
//       formData.append('course_title', courseTitle);
      
//       const response = await fetch(`${API_BASE}/enroll-course`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateCourseProgress: async (userId, courseId, progress, quizScore = null, timeSpent = 0) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('course_id', courseId);
//       formData.append('progress', progress.toString());
//       if (quizScore !== null) formData.append('quiz_score', quizScore.toString());
//       formData.append('time_spent', timeSpent.toString());
      
//       const response = await fetch(`${API_BASE}/update-course-progress`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseProgress: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/course-progress/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getUserCourses: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user-courses/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseStats: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/course-stats/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   browseCourses: async (search = '', difficulty = 'all', minRating = 0, limit = 20) => {
//     try {
//       const params = new URLSearchParams({
//         search,
//         difficulty,
//         min_rating: minRating.toString(),
//         limit: limit.toString()
//       });
      
//       const response = await fetch(`${API_BASE}/browse-courses?${params}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getSimilarCourses: async (courseTitle, limit = 5) => {
//     try {
//       const response = await fetch(`${API_BASE}/similar-courses/${courseTitle}?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getAllCourses: async (limit = 50) => {
//     try {
//       const response = await fetch(`${API_BASE}/all-courses?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== PDF LEARNING ==========
//   uploadPDF: async (file) => {
//     try {
//       const formData = new FormData();
//       formData.append('file', file);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.UPLOAD}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateFlashcards: async (documentId, topic, count, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('count', count.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.FLASHCARDS}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateInteractiveQuiz: async (userId, documentId, topic, numQuestions, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('num_questions', numQuestions.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QUIZ}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   submitQuiz: async (userId, quizId, userAnswers, timeTaken) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('quiz_id', quizId);
//       formData.append('user_answers', JSON.stringify(userAnswers));
//       formData.append('time_taken', timeTaken.toString());
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUBMIT_QUIZ}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateSummary: async (documentId, style, target) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('style', style);
//       formData.append('target', target);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUMMARY}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateNotes: async (documentId, depth, formatType, topic) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('depth', depth);
//       formData.append('format_type', formatType);
//       if (topic) formData.append('topic', topic);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.NOTES}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   askQuestion: async (documentId, question) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('question', question);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QA}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   learnTopic: async (topic, level) => {
//     try {
//       const dummyDocumentId = "dummy_topic_learning_id";
//       const formData = new FormData();
//       formData.append('document_id', dummyDocumentId);
//       formData.append('topic', topic);
//       formData.append('level', level);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.TOPIC_LEARNING}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== HISTORY & PROGRESS ==========
//   getUserHistory: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.USER_HISTORY}/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getRecentActivities: async (limit = 20) => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.RECENT_ACTIVITIES}?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getQuizScores: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QUIZ_SCORES}/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== DEBUG & UTILITY ==========
//   debugRoutes: async () => {
//     try {
//       const response = await fetch(`${API_BASE}/debug/routes`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   debugUsers: async () => {
//     try {
//       const response = await fetch(`${API_BASE}/debug/users`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   }
// };

// export default api;


// import { API_BASE, API_ENDPOINTS, ERROR_MESSAGES } from './apiConstants';

// const handleResponse = async (response) => {
//   if (!response.ok) {
//     const error = await response.text();
//     throw new Error(error || ERROR_MESSAGES.SERVER_ERROR);
//   }
//   return response.json();
// };

// export const api = {
//   // ========== HEALTH CHECK ==========
//   healthCheck: async () => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.HEALTH}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== AUTHENTICATION ==========
//   signup: async (userData) => {
//     try {
//       const formData = new FormData();
//       Object.keys(userData).forEach(key => {
//         formData.append(key, userData[key]);
//       });
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SIGNUP}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   login: async (email, password) => {
//     try {
//       const formData = new FormData();
//       formData.append('email', email);
//       formData.append('password', password);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.LOGIN}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== USER PROFILE ==========
//   getUser: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateProfile: async (userId, profileData) => {
//     try {
//       const formData = new FormData();
//       Object.keys(profileData).forEach(key => {
//         if (profileData[key] !== undefined && profileData[key] !== null) {
//           formData.append(key, profileData[key]);
//         }
//       });
      
//       const response = await fetch(`${API_BASE}/update-profile/${userId}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateUserInterests: async (userId, interests) => {
//     try {
//       const formData = new FormData();
//       formData.append('interests', interests);
      
//       const response = await fetch(`${API_BASE}/update-interests/${userId}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       console.error('Error updating interests:', error);
//       // Simulate success for demo
//       return { 
//         success: true, 
//         message: 'Interests updated successfully (demo mode)',
//         user: {
//           id: userId,
//           interests: interests.split(',').map(i => i.trim()).filter(i => i)
//         }
//       };
//     }
//   },

//   // ========== DASHBOARD & PROGRESS ==========
//   getDashboardData: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/dashboard/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       console.error('Dashboard error:', error);
//       // Return mock data if backend fails
//       return {
//         success: true,
//         user: {
//           id: userId,
//           name: "Demo User",
//           points: 30,
//           streak_days: 1,
//           level: "Beginner",
//           interests: ["programming", "technology", "machine learning"],
//           experience_level: "beginner"
//         },
//         quiz_stats: {
//           total_quizzes: 0,
//           average_score: 50,
//           best_score: 100,
//           quizzes_today: 0
//         },
//         course_stats: {
//           total_courses: 0,
//           completed_courses: 0,
//           in_progress_courses: 0,
//           average_progress: 0,
//           total_learning_time: 60,
//           enrolled_courses: []
//         },
//         learning_activity: {
//           total_activities: 0,
//           weekly_activities: 0,
//           recent_activities: []
//         },
//         achievements: {
//           quizzes_completed: false,
//           courses_completed: false,
//           streak_7_days: false,
//           streak_30_days: false,
//           perfect_quiz: false,
//           course_master: false,
//           weekly_learner: false
//         }
//       };
//     }
//   },

//   getProgressHistory: async (userId, days = 30) => {
//     try {
//       const response = await fetch(`${API_BASE}/progress-history/${userId}?days=${days}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== COURSE RECOMMENDATIONS ==========
//   generateCourseRecommendations: async (userId) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
      
//       const response = await fetch(`${API_BASE}/generate-recommendations`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       console.error('Error generating recommendations:', error);
//       // Return mock data
//       return {
//         success: true,
//         message: "Course recommendations generated successfully (demo mode)",
//         recommendations: [
//           {
//             course_id: 1,
//             title: "Introduction to Python Programming",
//             university: "University of Michigan",
//             difficulty: "Beginner",
//             rating: 4.8,
//             match_score: 0.95,
//             description: "Learn Python programming fundamentals for beginners.",
//             skills: "Python, Programming, Computer Science",
//             url: "#",
//             enrolled: false
//           },
//           {
//             course_id: 2,
//             title: "Machine Learning Fundamentals",
//             university: "Stanford University",
//             difficulty: "Intermediate",
//             rating: 4.7,
//             match_score: 0.88,
//             description: "Introduction to machine learning concepts and algorithms.",
//             skills: "Machine Learning, Python, Statistics",
//             url: "#",
//             enrolled: false
//           }
//         ],
//         count: 2,
//         based_on: {
//           interests: ["programming", "technology"]
//         }
//       };
//     }
//   },

//   getCourseRecommendations: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/get-recommendations/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       console.error('Course recommendations error:', error);
//       // Return mock recommendations if backend fails
//       return {
//         success: true,
//         recommendations: [
//           {
//             course_id: 1,
//             title: "Introduction to Python Programming",
//             university: "University of Michigan",
//             difficulty: "Beginner",
//             rating: 4.8,
//             match_score: 0.95,
//             description: "Learn Python programming fundamentals for beginners.",
//             skills: "Python, Programming, Computer Science",
//             url: "#",
//             enrolled: false
//           },
//           {
//             course_id: 2,
//             title: "Machine Learning Fundamentals",
//             university: "Stanford University",
//             difficulty: "Intermediate",
//             rating: 4.7,
//             match_score: 0.88,
//             description: "Introduction to machine learning concepts and algorithms.",
//             skills: "Machine Learning, Python, Statistics",
//             url: "#",
//             enrolled: false
//           },
//           {
//             course_id: 3,
//             title: "Web Development Bootcamp",
//             university: "MIT",
//             difficulty: "Beginner",
//             rating: 4.6,
//             match_score: 0.82,
//             description: "Build modern web applications from scratch.",
//             skills: "HTML, CSS, JavaScript, React",
//             url: "#",
//             enrolled: false
//           },
//           {
//             course_id: 4,
//             title: "Java Programming Fundamentals",
//             university: "Duke University",
//             difficulty: "Beginner",
//             rating: 4.5,
//             match_score: 0.90,
//             description: "Learn Java programming from basics to advanced concepts.",
//             skills: "Java, OOP, Programming, Algorithms",
//             url: "#",
//             enrolled: false
//           },
//           {
//             course_id: 5,
//             title: "Data Structures and Algorithms",
//             university: "University of California",
//             difficulty: "Intermediate",
//             rating: 4.9,
//             match_score: 0.85,
//             description: "Master data structures and algorithms for coding interviews.",
//             skills: "Algorithms, Data Structures, Problem Solving",
//             url: "#",
//             enrolled: false
//           }
//         ],
//         count: 5,
//         source: "demo_mode"
//       };
//     }
//   },

//   enrollCourse: async (userId, courseId, courseTitle) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('course_id', courseId);
//       formData.append('course_title', courseTitle);
      
//       const response = await fetch(`${API_BASE}/enroll-course`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       console.error('Error enrolling in course:', error);
//       // Simulate success for demo
//       return {
//         success: true,
//         message: "Successfully enrolled in course (demo mode)",
//         course: {
//           id: courseId,
//           title: courseTitle
//         },
//         points_earned: 10
//       };
//     }
//   },

//   updateCourseProgress: async (userId, courseId, progress, quizScore = null, timeSpent = 0) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('course_id', courseId);
//       formData.append('progress', progress.toString());
//       if (quizScore !== null) formData.append('quiz_score', quizScore.toString());
//       formData.append('time_spent', timeSpent.toString());
      
//       const response = await fetch(`${API_BASE}/update-course-progress`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseProgress: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/course-progress/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getUserCourses: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user-courses/${userId}`);
//       const data = await handleResponse(response);
//       return data;
//     } catch (error) {
//       console.error('Error getting user courses:', error);
//       // Return mock data
//       return {
//         success: true,
//         enrolled_courses: [],
//         recommended_courses: [],
//         user_interests: [],
//         total_enrolled: 0,
//         total_completed: 0
//       };
//     }
//   },

//   getCourseStats: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/course-stats/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   browseCourses: async (search = '', difficulty = 'all', minRating = 0, limit = 20) => {
//     try {
//       const params = new URLSearchParams({
//         search,
//         difficulty,
//         min_rating: minRating.toString(),
//         limit: limit.toString()
//       });
      
//       const response = await fetch(`${API_BASE}/browse-courses?${params}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getSimilarCourses: async (courseTitle, limit = 5) => {
//     try {
//       const response = await fetch(`${API_BASE}/similar-courses/${encodeURIComponent(courseTitle)}?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       console.error('Error getting similar courses:', error);
//       // Return mock similar courses
//       return {
//         success: true,
//         original_course: courseTitle,
//         similar_courses: [
//           {
//             course_id: 101,
//             title: `Advanced ${courseTitle}`,
//             university: "University of Technology",
//             difficulty: "Advanced",
//             rating: 4.5,
//             description: `Advanced concepts in ${courseTitle}`,
//             skills: `${courseTitle}, Advanced Topics`,
//             match_score: 0.85
//           },
//           {
//             course_id: 102,
//             title: `${courseTitle} Fundamentals`,
//             university: "Learning University",
//             difficulty: "Beginner",
//             rating: 4.2,
//             description: `Basic concepts in ${courseTitle}`,
//             skills: `${courseTitle}, Fundamentals`,
//             match_score: 0.75
//           },
//           {
//             course_id: 103,
//             title: `Practical ${courseTitle} Projects`,
//             university: "Project University",
//             difficulty: "Intermediate",
//             rating: 4.6,
//             description: `Hands-on projects in ${courseTitle}`,
//             skills: `${courseTitle}, Projects`,
//             match_score: 0.80
//           }
//         ],
//         count: 3
//       };
//     }
//   },

//   getAllCourses: async (limit = 50) => {
//     try {
//       const response = await fetch(`${API_BASE}/all-courses?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== PDF LEARNING ==========
//   uploadPDF: async (file) => {
//     try {
//       const formData = new FormData();
//       formData.append('file', file);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.UPLOAD}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateFlashcards: async (documentId, topic, count, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('count', count.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.FLASHCARDS}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateInteractiveQuiz: async (userId, documentId, topic, numQuestions, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('num_questions', numQuestions.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QUIZ}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   submitQuiz: async (userId, quizId, userAnswers, timeTaken) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('quiz_id', quizId);
//       formData.append('user_answers', JSON.stringify(userAnswers));
//       formData.append('time_taken', timeTaken.toString());
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUBMIT_QUIZ}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateSummary: async (documentId, style, target) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('style', style);
//       formData.append('target', target);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.SUMMARY}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateNotes: async (documentId, depth, formatType, topic) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('depth', depth);
//       formData.append('format_type', formatType);
//       if (topic) formData.append('topic', topic);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.NOTES}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   askQuestion: async (documentId, question) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('question', question);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QA}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   learnTopic: async (topic, level) => {
//     try {
//       const dummyDocumentId = "dummy_topic_learning_id";
//       const formData = new FormData();
//       formData.append('document_id', dummyDocumentId);
//       formData.append('topic', topic);
//       formData.append('level', level);
      
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.TOPIC_LEARNING}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== HISTORY & PROGRESS ==========
//   getUserHistory: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.USER_HISTORY}/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getRecentActivities: async (limit = 20) => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.RECENT_ACTIVITIES}?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getQuizScores: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}${API_ENDPOINTS.QUIZ_SCORES}/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== DEBUG & UTILITY ==========
//   debugRoutes: async () => {
//     try {
//       const response = await fetch(`${API_BASE}/debug/routes`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   debugUsers: async () => {
//     try {
//       const response = await fetch(`${API_BASE}/debug/users`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   }
// };

// export default api;



// import { API_BASE, ERROR_MESSAGES } from './apiConstants';

// const handleResponse = async (response) => {
//   if (!response.ok) {
//     const error = await response.text();
//     throw new Error(error || ERROR_MESSAGES.SERVER_ERROR);
//   }
//   return response.json();
// };

// export const api = {
//   // ========== HEALTH CHECK ==========
//   healthCheck: async () => {
//     try {
//       const response = await fetch(`${API_BASE}/health`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== AUTHENTICATION ==========
//   signup: async (userData) => {
//     try {
//       const formData = new FormData();
//       Object.keys(userData).forEach(key => {
//         formData.append(key, userData[key]);
//       });
      
//       const response = await fetch(`${API_BASE}/signup`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   login: async (email, password) => {
//     try {
//       const formData = new FormData();
//       formData.append('email', email);
//       formData.append('password', password);
      
//       const response = await fetch(`${API_BASE}/login`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== USER PROFILE ==========
//   getUser: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateProfile: async (userId, profileData) => {
//     try {
//       const formData = new FormData();
//       Object.keys(profileData).forEach(key => {
//         if (profileData[key] !== undefined && profileData[key] !== null) {
//           formData.append(key, profileData[key]);
//         }
//       });
      
//       const response = await fetch(`${API_BASE}/update-profile/${userId}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateUserInterests: async (userId, interests) => {
//     try {
//       const formData = new FormData();
//       formData.append('interests', interests);
      
//       const response = await fetch(`${API_BASE}/update-interests/${userId}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getUserProfile: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user-profile/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getUserDocuments: async (userId, limit = 20) => {
//     try {
//       const response = await fetch(`${API_BASE}/user-documents/${userId}?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   changePassword: async (userId, currentPassword, newPassword) => {
//     try {
//       const formData = new FormData();
//       formData.append('current_password', currentPassword);
//       formData.append('new_password', newPassword);
      
//       const response = await fetch(`${API_BASE}/change-password/${userId}`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== DASHBOARD & PROGRESS ==========
//   getDashboardData: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/dashboard/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getProgressHistory: async (userId, days = 30) => {
//     try {
//       const response = await fetch(`${API_BASE}/progress-history/${userId}?days=${days}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== COURSE RECOMMENDATIONS ==========
//   generateCourseRecommendations: async (userId) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
      
//       const response = await fetch(`${API_BASE}/generate-recommendations`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseRecommendations: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/get-recommendations/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   enrollCourse: async (userId, courseId, courseTitle) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('course_id', courseId);
//       formData.append('course_title', courseTitle);
      
//       const response = await fetch(`${API_BASE}/enroll-course`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   updateCourseProgress: async (userId, courseId, progress, quizScore = null, timeSpent = 0) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('course_id', courseId);
//       formData.append('progress', progress.toString());
//       if (quizScore !== null) formData.append('quiz_score', quizScore.toString());
//       formData.append('time_spent', timeSpent.toString());
      
//       const response = await fetch(`${API_BASE}/update-course-progress`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseProgress: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/course-progress/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getUserCourses: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user-courses/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getCourseStats: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/course-stats/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   browseCourses: async (search = '', difficulty = 'all', minRating = 0, limit = 20) => {
//     try {
//       const params = new URLSearchParams({
//         search,
//         difficulty,
//         min_rating: minRating.toString(),
//         limit: limit.toString()
//       });
      
//       const response = await fetch(`${API_BASE}/browse-courses?${params}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getSimilarCourses: async (courseTitle, limit = 5) => {
//     try {
//       const response = await fetch(`${API_BASE}/similar-courses/${encodeURIComponent(courseTitle)}?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getAllCourses: async (limit = 50) => {
//     try {
//       const response = await fetch(`${API_BASE}/all-courses?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== PDF LEARNING ==========
//   uploadPDF: async (file) => {
//     try {
//       const formData = new FormData();
//       formData.append('file', file);
      
//       const response = await fetch(`${API_BASE}/upload`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateFlashcards: async (documentId, topic, count, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('count', count.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}/flashcards`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateInteractiveQuiz: async (userId, documentId, topic, numQuestions, difficulty) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('document_id', documentId);
//       if (topic) formData.append('topic', topic);
//       formData.append('num_questions', numQuestions.toString());
//       formData.append('difficulty', difficulty);
      
//       const response = await fetch(`${API_BASE}/interactive-quiz`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   submitQuiz: async (userId, quizId, userAnswers, timeTaken) => {
//     try {
//       const formData = new FormData();
//       formData.append('user_id', userId);
//       formData.append('quiz_id', quizId);
//       formData.append('user_answers', JSON.stringify(userAnswers));
//       formData.append('time_taken', timeTaken.toString());
      
//       const response = await fetch(`${API_BASE}/submit-quiz`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateSummary: async (documentId, style, target) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('style', style);
//       formData.append('target', target);
      
//       const response = await fetch(`${API_BASE}/summary`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   generateNotes: async (documentId, depth, formatType, topic) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('depth', depth);
//       formData.append('format_type', formatType);
//       if (topic) formData.append('topic', topic);
      
//       const response = await fetch(`${API_BASE}/notes`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   askQuestion: async (documentId, question) => {
//     try {
//       const formData = new FormData();
//       formData.append('document_id', documentId);
//       formData.append('question', question);
      
//       const response = await fetch(`${API_BASE}/qa`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   learnTopic: async (topic, level) => {
//     try {
//       const dummyDocumentId = "dummy_topic_learning_id";
//       const formData = new FormData();
//       formData.append('document_id', dummyDocumentId);
//       formData.append('topic', topic);
//       formData.append('level', level);
      
//       const response = await fetch(`${API_BASE}/learn-topic`, {
//         method: 'POST',
//         body: formData,
//       });
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== HISTORY & PROGRESS ==========
//   getUserHistory: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/user-history/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getRecentActivities: async (limit = 20) => {
//     try {
//       const response = await fetch(`${API_BASE}/recent-activities?limit=${limit}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   getQuizScores: async (userId) => {
//     try {
//       const response = await fetch(`${API_BASE}/quiz-scores/${userId}`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   // ========== DEBUG & UTILITY ==========
//   debugRoutes: async () => {
//     try {
//       const response = await fetch(`${API_BASE}/debug/routes`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   },

//   debugUsers: async () => {
//     try {
//       const response = await fetch(`${API_BASE}/debug/users`);
//       return handleResponse(response);
//     } catch (error) {
//       throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
//     }
//   }
// };



import { API_BASE, ERROR_MESSAGES } from './apiConstants';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || ERROR_MESSAGES.SERVER_ERROR);
  }
  return response.json();
};

export const api = {
  // ========== HEALTH CHECK ==========
  healthCheck: async () => {
    try {
      const response = await fetch(`${API_BASE}/health`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // ========== AUTHENTICATION ==========
  signup: async (userData) => {
    try {
      const formData = new FormData();
      Object.keys(userData).forEach(key => {
        formData.append(key, userData[key]);
      });
      
      const response = await fetch(`${API_BASE}/signup`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  login: async (email, password) => {
    try {
      const formData = new FormData();
      formData.append('email', email);
      formData.append('password', password);
      
      const response = await fetch(`${API_BASE}/login`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // ========== USER PROFILE ==========
  getUser: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/user/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  updateProfile: async (userId, profileData) => {
    try {
      const formData = new FormData();
      Object.keys(profileData).forEach(key => {
        if (profileData[key] !== undefined && profileData[key] !== null) {
          formData.append(key, profileData[key]);
        }
      });
      
      const response = await fetch(`${API_BASE}/update-profile/${userId}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  updateUserInterests: async (userId, interests) => {
    try {
      const formData = new FormData();
      formData.append('interests', interests);
      
      const response = await fetch(`${API_BASE}/update-interests/${userId}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getUserProfile: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/user-profile/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getUserDocuments: async (userId, limit = 20) => {
    try {
      const response = await fetch(`${API_BASE}/user-documents/${userId}?limit=${limit}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  changePassword: async (userId, currentPassword, newPassword) => {
    try {
      const formData = new FormData();
      formData.append('current_password', currentPassword);
      formData.append('new_password', newPassword);
      
      const response = await fetch(`${API_BASE}/change-password/${userId}`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // ========== DASHBOARD & PROGRESS ==========
  getDashboardData: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/dashboard/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getProgressHistory: async (userId, days = 30) => {
    try {
      const response = await fetch(`${API_BASE}/progress-history/${userId}?days=${days}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // ========== COURSE RECOMMENDATIONS ==========
  getCategorizedCourses: async () => {
    try {
      const response = await fetch(`${API_BASE}/categorized-courses`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  generateCourseRecommendations: async (userId) => {
    try {
      const formData = new FormData();
      formData.append('user_id', userId);
      
      const response = await fetch(`${API_BASE}/generate-recommendations`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getCourseRecommendations: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/get-recommendations/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  enrollCourse: async (userId, courseId, courseTitle) => {
    try {
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('course_id', courseId);
      formData.append('course_title', courseTitle);
      
      const response = await fetch(`${API_BASE}/enroll-course`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  updateCourseProgress: async (userId, courseId, progress, quizScore = null, timeSpent = 0) => {
    try {
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('course_id', courseId);
      formData.append('progress', progress.toString());
      if (quizScore !== null) formData.append('quiz_score', quizScore.toString());
      formData.append('time_spent', timeSpent.toString());
      
      const response = await fetch(`${API_BASE}/update-course-progress`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getCourseProgress: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/course-progress/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getUserCourses: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/user-courses/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getCourseStats: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/course-stats/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  browseCourses: async (search = '', difficulty = 'all', minRating = 0, limit = 20) => {
    try {
      const params = new URLSearchParams({
        search,
        difficulty,
        min_rating: minRating.toString(),
        limit: limit.toString()
      });
      
      const response = await fetch(`${API_BASE}/browse-courses?${params}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getSimilarCourses: async (courseTitle, limit = 5) => {
    try {
      const response = await fetch(`${API_BASE}/similar-courses/${encodeURIComponent(courseTitle)}?limit=${limit}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getAllCourses: async (limit = 50) => {
    try {
      const response = await fetch(`${API_BASE}/all-courses?limit=${limit}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // ========== PDF LEARNING ==========
  uploadPDF: async (file) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      
      const response = await fetch(`${API_BASE}/upload`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  generateFlashcards: async (documentId, topic, count, difficulty) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      if (topic) formData.append('topic', topic);
      formData.append('count', count.toString());
      formData.append('difficulty', difficulty);
      
      const response = await fetch(`${API_BASE}/flashcards`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  generateInteractiveQuiz: async (userId, documentId, topic, numQuestions, difficulty) => {
    try {
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('document_id', documentId);
      if (topic) formData.append('topic', topic);
      formData.append('num_questions', numQuestions.toString());
      formData.append('difficulty', difficulty);
      
      const response = await fetch(`${API_BASE}/interactive-quiz`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  submitQuiz: async (userId, quizId, userAnswers, timeTaken) => {
    try {
      const formData = new FormData();
      formData.append('user_id', userId);
      formData.append('quiz_id', quizId);
      formData.append('user_answers', JSON.stringify(userAnswers));
      formData.append('time_taken', timeTaken.toString());
      
      const response = await fetch(`${API_BASE}/submit-quiz`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  generateSummary: async (documentId, style, target) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      formData.append('style', style);
      formData.append('target', target);
      
      const response = await fetch(`${API_BASE}/summary`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  generateNotes: async (documentId, depth, formatType, topic) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      formData.append('depth', depth);
      formData.append('format_type', formatType);
      if (topic) formData.append('topic', topic);
      
      const response = await fetch(`${API_BASE}/notes`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  askQuestion: async (documentId, question) => {
    try {
      const formData = new FormData();
      formData.append('document_id', documentId);
      formData.append('question', question);
      
      const response = await fetch(`${API_BASE}/qa`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  learnTopic: async (topic, level) => {
    try {
      const dummyDocumentId = "dummy_topic_learning_id";
      const formData = new FormData();
      formData.append('document_id', dummyDocumentId);
      formData.append('topic', topic);
      formData.append('level', level);
      
      const response = await fetch(`${API_BASE}/learn-topic`, {
        method: 'POST',
        body: formData,
      });
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // ========== HISTORY & PROGRESS ==========
  getUserHistory: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/user-history/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getRecentActivities: async (limit = 20) => {
    try {
      const response = await fetch(`${API_BASE}/recent-activities?limit=${limit}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  getQuizScores: async (userId) => {
    try {
      const response = await fetch(`${API_BASE}/quiz-scores/${userId}`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  // ========== DEBUG & UTILITY ==========
  debugRoutes: async () => {
    try {
      const response = await fetch(`${API_BASE}/debug/routes`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  },

  debugUsers: async () => {
    try {
      const response = await fetch(`${API_BASE}/debug/users`);
      return handleResponse(response);
    } catch (error) {
      throw new Error(ERROR_MESSAGES.NETWORK_ERROR);
    }
  }
};