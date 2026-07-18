// GoogleProvider.jsx
import { GoogleOAuthProvider } from "@react-oauth/google";

const clientId = "338098078269-0d7ge8fp6lqojt3d4o8thfis2ujompbb.apps.googleusercontent.com";

export default function GoogleProvider({ children }) {
  return (
    <GoogleOAuthProvider clientId={clientId}>
      {children}
    </GoogleOAuthProvider>
  );
}
