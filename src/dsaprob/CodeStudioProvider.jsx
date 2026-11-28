import { AuthProvider } from "../context/AuthContext";

export default function CodeStudioProvider({ children }) {
  return (
    <AuthProvider>
      {children}
    </AuthProvider>
  );
}