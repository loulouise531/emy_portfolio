import MainRouter from "./MainRouter";
import AuthProvider from "./context/AuthContext.jsx";
function App() {
    return (
        <AuthProvider>
            <MainRouter />
        </AuthProvider>
    );
}
export default App;