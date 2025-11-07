import { Routes, Route } from 'react-router-dom';
import Landing from './pages/Landing';
import Chat from './pages/Chat';
import Login from './pages/Login';
import Register from './pages/Register';
import UserView from './pages/UserView';
import ProtectedRoute from './pages/Protected';

export const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={<Login />} />

      <Route path="/messages" element={
        <ProtectedRoute> 
          <Chat />
        </ProtectedRoute>
      }
      />

      <Route path="/register" element={<Register />} />
      
      <Route path="/me" element={
        <ProtectedRoute>
          <UserView />
        </ProtectedRoute>
      } />
    </Routes>
  );
};