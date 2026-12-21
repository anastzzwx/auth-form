import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { LoginForm } from './components/LoginForm';

export default function App() {
  return (
    <>
      <Header />
      <main className="main">
        <LoginForm />
      </main>
      <Footer />
    </>
  );
}