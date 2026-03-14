import Header from '../components/Header';
import Footer from '../components/Footer';
import FetchItems from '../components/FetchItems';
import { Outlet } from 'react-router-dom';
import {useSelector} from "react-redux";
import LoadingSpinner from "../components/LoadingSpinner";

function App() {
  const fetchStatus = useSelector((store) => store.fetchStatus);
  return (
    <div>
      <Header></Header>
      <FetchItems></FetchItems>
      {fetchStatus.currentlyFetching ? <LoadingSpinner /> : <Outlet />}
      <Footer></Footer>
    </div>
  );
}

export default App;
