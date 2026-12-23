import './App.scss';
import Header from './components/Header/Header';
import { Routes, Route} from 'react-router-dom';
import Footer from './components/Footer/Footer'
import AboutUs from './components/AboutUs/AboutUs'
import SideBar from './components/SideBar/SideBar';
import AZSearch from './components/AZSearch/AZSearch';
import SearchInput from './components/SearchInput/SearchInput';
import Category  from './components/Сategory/Сategory';
import MainPage from './components/MainPage/MainPage';
import Contacts from './components/Contacts/Contacts';
import LinksSlider from './components/LinksSlider/LinksSlider'
function App() {
  return (
    <div className="App">
     <Header/>
     <LinksSlider/>
     <SearchInput/>
     <main>
      <SideBar/>
      <section>
      <Routes>
       <Route path='/' element={<MainPage/>}/>
       <Route path='/about-us' element={<AboutUs/>}/>
       <Route path='/AZSearch' element={<AZSearch/>}/>
       <Route path='/contacts' element={<Contacts/>}/>
       <Route path='/category/:url' element={<Category/>}/>
      </Routes>
      </section>
      </main>
      <Footer/>
    </div>
  );
}

export default App;
