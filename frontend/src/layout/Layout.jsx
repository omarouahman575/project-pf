
import 'bootstrap/dist/css/bootstrap.min.css';
import Footer from "./Footer";
import Navbar from "./Navbar";



export default function Layout({ children }) {
    return (
        
        <div style={{ 
            display: 'flex', 
            flexDirection: 'column', 
            minHeight: '100vh' 
        }}>
            <Navbar />
            
            
            <main style={{ flex: 1 }}>
                {children}
            </main>

            <Footer />
        </div>
    )
}