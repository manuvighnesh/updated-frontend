// // src/App.js - UPDATED
// import React, { useState, useEffect } from 'react';
// import Login from './components/Auth/Login.jsx';
// import Signup from './components/Auth/Signup.jsx'; // Import Signup
// import Dashboard from './components/Dashboard/Dashboard.jsx';
// import PDFLearning from './components/PDFLearning/PDFLearning.jsx';
// import TopicLearning from './components/TopicLearning/TopicLearning.jsx';
// import { BackendConnectionCheck, BackendError } from './components/Common/LoadingSpinner.jsx';
// import { api } from './services/api.js';

// function App() {
//   const [user, setUser] = useState(null);
//   const [mode, setMode] = useState(null);
//   const [backendStatus, setBackendStatus] = useState('checking');
//   const [authMode, setAuthMode] = useState('login'); // 'login' or 'signup'

//   useEffect(() => {
//     const checkBackend = async () => {
//       try {
//         await api.healthCheck();
//         setBackendStatus('connected');
//         console.log('✅ Backend is connected');
//       } catch (error) {
//         setBackendStatus('error');
//         console.error('❌ Cannot connect to backend:', error);
//       }
//     };
    
//     checkBackend();
    
//     // Check for existing user session
//     const savedUser = localStorage.getItem('user');
//     if (savedUser) {
//       try {
//         setUser(JSON.parse(savedUser));
//       } catch (err) {
//         localStorage.removeItem('user');
//       }
//     }
//   }, []);

//   const handleLogin = (userData) => {
//     setUser(userData);
//     localStorage.setItem('user', JSON.stringify(userData));
//   };

//   const handleSignup = (userData) => {
//     setUser(userData);
//     localStorage.setItem('user', JSON.stringify(userData));
//     setAuthMode('login'); // Switch back to login mode after successful signup
//   };

//   const handleLogout = () => {
//     setUser(null);
//     setMode(null);
//     localStorage.removeItem('user');
//   };

//   const handleBack = () => {
//     setMode(null);
//   };

//   const handleRetryConnection = () => {
//     setBackendStatus('checking');
//     window.location.reload();
//   };

//   // Show backend connection status
//   if (backendStatus === 'checking') {
//     return <BackendConnectionCheck />;
//   }

//   if (backendStatus === 'error') {
//     return <BackendError onRetry={handleRetryConnection} />;
//   }

//   // Show authentication pages
//   if (!user) {
//     if (authMode === 'signup') {
//       return <Signup onSignup={handleSignup} onBack={() => setAuthMode('login')} />;
//     }
//     return <Login onLogin={handleLogin} onShowSignup={() => setAuthMode('signup')} />;
//   }

//   // Main app after login
//   if (!mode) {
//     return <Dashboard user={user} onLogout={handleLogout} onSelectMode={setMode} />;
//   }

//   if (mode === 'pdf') {
//     return <PDFLearning user={user} onBack={handleBack} />;
//   }

//   if (mode === 'topic') {
//     return <TopicLearning user={user} onBack={handleBack} />;
//   }

//   return null;
// }

// export default App;

// ------------------------------------------------------------------------------------------------------------------------
// // frontend/src/App.js - CORRECTED
// import React, { useState, useEffect } from 'react';
// import Login from './components/Auth/Login.jsx';
// import Signup from './components/Auth/Signup.jsx';
// import EnhancedDashboard from './components/Dashboard/EnhancedDashboard.jsx';
// import PDFLearning from './components/PDFLearning/PDFLearning.jsx';
// import TopicLearning from './components/TopicLearning/TopicLearning.jsx';
// import { BackendConnectionCheck, BackendError } from './components/Common/LoadingSpinner.jsx';
// import { api } from './services/api.js';

// function App() {
//   const [user, setUser] = useState(null);
//   const [mode, setMode] = useState(null);
//   const [backendStatus, setBackendStatus] = useState('checking');
//   const [authMode, setAuthMode] = useState('login');

//   useEffect(() => {
//     // Create an async function inside useEffect
//     const initializeApp = async () => {
//       // Check backend connection
//       try {
//         await api.healthCheck();
//         setBackendStatus('connected');
//         console.log('✅ Backend is connected');
//       } catch (error) {
//         setBackendStatus('error');
//         console.error('❌ Cannot connect to backend:', error);
//       }
      
//       // Check for existing user session
//       const savedUser = localStorage.getItem('user');
//       if (savedUser) {
//         try {
//           const parsedUser = JSON.parse(savedUser);
//           setUser(parsedUser);
          
//           // Refresh user data from backend if we have an ID
//           if (parsedUser.id) {
//             try {
//               const dashboardData = await api.getDashboardData(parsedUser.id);
//               if (dashboardData.user) {
//                 // Update user data with latest from backend
//                 const updatedUser = { 
//                   ...parsedUser, 
//                   ...dashboardData.user,
//                   points: dashboardData.user.points || parsedUser.points || 0,
//                   streak_days: dashboardData.user.streak_days || parsedUser.streak_days || 0
//                 };
//                 setUser(updatedUser);
//                 localStorage.setItem('user', JSON.stringify(updatedUser));
//               }
//             } catch (err) {
//               console.warn('Could not refresh user data:', err);
//               // Continue with saved user even if refresh fails
//             }
//           }
//         } catch (err) {
//           console.error('Error parsing saved user:', err);
//           localStorage.removeItem('user');
//         }
//       }
//     };

//     // Call the async function
//     initializeApp();
//   }, []); // Empty dependency array means this runs once on mount

//   const handleLogin = (userData) => {
//     const userWithId = { ...userData, id: userData._id || userData.id };
//     setUser(userWithId);
//     localStorage.setItem('user', JSON.stringify(userWithId));
//   };

//   const handleSignup = (userData) => {
//     const userWithId = { ...userData, id: userData._id || userData.id };
//     setUser(userWithId);
//     localStorage.setItem('user', JSON.stringify(userWithId));
//     setAuthMode('login');
//   };

//   const handleLogout = () => {
//     setUser(null);
//     setMode(null);
//     localStorage.removeItem('user');
//   };

//   const handleBack = () => {
//     setMode(null);
//   };

//   const handleRetryConnection = () => {
//     setBackendStatus('checking');
//     window.location.reload();
//   };

//   // Show backend connection status
//   if (backendStatus === 'checking') {
//     return <BackendConnectionCheck />;
//   }

//   if (backendStatus === 'error') {
//     return <BackendError onRetry={handleRetryConnection} />;
//   }

//   // Show authentication pages
//   if (!user) {
//     if (authMode === 'signup') {
//       return <Signup onSignup={handleSignup} onBack={() => setAuthMode('login')} />;
//     }
//     return <Login onLogin={handleLogin} onShowSignup={() => setAuthMode('signup')} />;
//   }

//   // Main app after login
//   if (!mode) {
//     return <EnhancedDashboard user={user} onLogout={handleLogout} onSelectMode={setMode} />;
//   }

//   if (mode === 'pdf') {
//     return <PDFLearning user={user} onBack={handleBack} />;
//   }

//   if (mode === 'topic') {
//     return <TopicLearning user={user} onBack={handleBack} />;
//   }

//   return null;
// }

// export default App;






// ----------------------------latest working---------------------------


// import React, { useState, useEffect } from 'react';
// import LandingPage from './components/Landing/LandingPage.jsx';
// import Login from './components/Auth/Login.jsx';
// import Signup from './components/Auth/Signup.jsx';
// import EnhancedDashboard from './components/Dashboard/EnhancedDashboard.jsx';
// import PDFLearning from './components/PDFLearning/PDFLearning.jsx';
// import TopicLearning from './components/TopicLearning/TopicLearning.jsx';
// import { BackendConnectionCheck, BackendError } from './components/Common/LoadingSpinner.jsx';
// import { api } from './services/api.js';

// function App() {
//   const [user, setUser] = useState(null);
//   const [mode, setMode] = useState(null);
//   const [backendStatus, setBackendStatus] = useState('checking');
//   const [authMode, setAuthMode] = useState('landing'); // Start with landing page

//   useEffect(() => {
//     const initializeApp = async () => {
//       try {
//         await api.healthCheck();
//         setBackendStatus('connected');
//       } catch (error) {
//         setBackendStatus('error');
//       }
      
//       const savedUser = localStorage.getItem('user');
//       if (savedUser) {
//         try {
//           const parsedUser = JSON.parse(savedUser);
//           setUser(parsedUser);
//           setAuthMode('authenticated');
//         } catch (err) {
//           localStorage.removeItem('user');
//         }
//       }
//     };

//     initializeApp();
//   }, []);

//   const handleGetStarted = () => {
//     setAuthMode('signup');
//   };

//   const handleSignIn = () => {
//     setAuthMode('login');
//   };

//   const handleLogin = (userData) => {
//     const userWithId = { ...userData, id: userData._id || userData.id };
//     setUser(userWithId);
//     setAuthMode('authenticated');
//     localStorage.setItem('user', JSON.stringify(userWithId));
//   };

//   const handleSignup = (userData) => {
//     const userWithId = { ...userData, id: userData._id || userData.id };
//     setUser(userWithId);
//     setAuthMode('authenticated');
//     localStorage.setItem('user', JSON.stringify(userWithId));
//   };

//   const handleLogout = () => {
//     setUser(null);
//     setMode(null);
//     setAuthMode('landing');
//     localStorage.removeItem('user');
//   };

//   const handleProfileUpdate = (updatedData) => {
//     const updatedUser = {
//       ...user,
//       ...updatedData,
//       interests: typeof updatedData.interests === 'string' 
//         ? updatedData.interests.split(',').map(i => i.trim()).filter(i => i)
//         : updatedData.interests || user.interests,
//       learning_goals: typeof updatedData.learning_goals === 'string'
//         ? updatedData.learning_goals.split(',').map(g => g.trim()).filter(g => g)
//         : updatedData.learning_goals || user.learning_goals
//     };
//     setUser(updatedUser);
//     localStorage.setItem('user', JSON.stringify(updatedUser));
//   };

//   const handleBack = () => {
//     setMode(null);
//   };

//   const handleRetryConnection = () => {
//     setBackendStatus('checking');
//     window.location.reload();
//   };

//   // Show backend connection status
//   if (backendStatus === 'checking') {
//     return <BackendConnectionCheck />;
//   }

//   if (backendStatus === 'error') {
//     return <BackendError onRetry={handleRetryConnection} />;
//   }

//   // Routing logic
//   if (authMode === 'landing') {
//     return <LandingPage onGetStarted={handleGetStarted} onSignIn={handleSignIn} />;
//   }

//   if (authMode === 'login') {
//     return <Login onLogin={handleLogin} onShowSignup={() => setAuthMode('signup')} />;
//   }

//   if (authMode === 'signup') {
//     return <Signup onSignup={handleSignup} onBack={() => setAuthMode('login')} />;
//   }

//   // Main app after login
//   if (!mode) {
//     return <EnhancedDashboard 
//       user={user} 
//       onLogout={handleLogout} 
//       onSelectMode={setMode}
//       onProfileUpdate={handleProfileUpdate}
//     />;
//   }

//   if (mode === 'pdf') {
//     return <PDFLearning user={user} onBack={handleBack} />;
//   }

//   if (mode === 'topic') {
//     return <TopicLearning user={user} onBack={handleBack} />;
//   }

//   return null;
// }

// export default App;


import React, { useState, useEffect } from 'react';
import LandingPage from './components/Landing/LandingPage.jsx';
import Login from './components/Auth/Login.jsx';
import Signup from './components/Auth/Signup.jsx';
import EnhancedDashboard from './components/Dashboard/EnhancedDashboard.jsx';
import PDFLearning from './components/PDFLearning/PDFLearning.jsx';
import TopicLearning from './components/TopicLearning/TopicLearning.jsx';
import UserProfile from './components/Profile/UserProfile.jsx';
import { BackendConnectionCheck, BackendError } from './components/Common/LoadingSpinner.jsx';
import { api } from './services/api.js';

function App() {
  const [user, setUser] = useState(null);
  const [mode, setMode] = useState(null);
  const [backendStatus, setBackendStatus] = useState('checking');
  const [authMode, setAuthMode] = useState('landing');

  useEffect(() => {
    const initializeApp = async () => {
      try {
        await api.healthCheck();
        setBackendStatus('connected');
      } catch (error) {
        setBackendStatus('error');
      }
      
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        try {
          const parsedUser = JSON.parse(savedUser);
          setUser(parsedUser);
          setAuthMode('authenticated');
        } catch (err) {
          localStorage.removeItem('user');
        }
      }
    };

    initializeApp();
  }, []);

  const handleGetStarted = () => {
    setAuthMode('signup');
  };

  const handleSignIn = () => {
    setAuthMode('login');
  };

  const handleLogin = (userData) => {
    const userWithId = { ...userData, id: userData._id || userData.id };
    setUser(userWithId);
    setAuthMode('authenticated');
    localStorage.setItem('user', JSON.stringify(userWithId));
  };

  const handleSignup = (userData) => {
    const userWithId = { ...userData, id: userData._id || userData.id };
    setUser(userWithId);
    setAuthMode('authenticated');
    localStorage.setItem('user', JSON.stringify(userWithId));
  };

  const handleLogout = () => {
    setUser(null);
    setMode(null);
    setAuthMode('landing');
    localStorage.removeItem('user');
  };

  const handleProfileUpdate = (updatedData) => {
    const updatedUser = {
      ...user,
      ...updatedData,
      interests: typeof updatedData.interests === 'string' 
        ? updatedData.interests.split(',').map(i => i.trim()).filter(i => i)
        : updatedData.interests || user.interests
    };
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  const handleBack = () => {
    setMode(null);
  };

  const handleRetryConnection = () => {
    setBackendStatus('checking');
    window.location.reload();
  };

  if (backendStatus === 'checking') {
    return <BackendConnectionCheck />;
  }

  if (backendStatus === 'error') {
    return <BackendError onRetry={handleRetryConnection} />;
  }

  if (authMode === 'landing') {
    return <LandingPage onGetStarted={handleGetStarted} onSignIn={handleSignIn} />;
  }

  if (authMode === 'login') {
    return <Login onLogin={handleLogin} onShowSignup={() => setAuthMode('signup')} />;
  }

  if (authMode === 'signup') {
    return <Signup onSignup={handleSignup} onBack={() => setAuthMode('login')} />;
  }

  if (mode === 'profile') {
    return <UserProfile 
      user={user} 
      onLogout={handleLogout}
      onProfileUpdate={handleProfileUpdate}
      onBack={() => setMode(null)} // ADD THIS LINE - This is what was missing!
    />;
  }

  if (!mode) {
    return <EnhancedDashboard 
      user={user} 
      onLogout={handleLogout} 
      onSelectMode={setMode}
      onProfileUpdate={handleProfileUpdate}
    />;
  }

  if (mode === 'pdf') {
    return <PDFLearning user={user} onBack={handleBack} />;
  }

  if (mode === 'topic') {
    return <TopicLearning user={user} onBack={handleBack} />;
  }

  return null;
}

export default App;