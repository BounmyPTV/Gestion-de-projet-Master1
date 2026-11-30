import './Layout.css';
import Header from './components/Header';
import Footer from './components/Footer';

export default function Layout({ title, children }) {
  return (
    <>
      <Header title={title}/>
        {children}
      <Footer />
    </>
  );

}