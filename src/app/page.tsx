import Baner from "./components/Baner";
import Category from "./components/Category";
import PopularCont from "./components/PopularCont";
import RestCont from "./components/RestCont";
import Testto from "./components/Testto";
import Navbar from "./shared/Navbar";


export default function Home() {
  return (
    <>
    <Navbar></Navbar>
    <Baner></Baner>
    <Category></Category>
    <PopularCont></PopularCont>
    <RestCont></RestCont>
    <Testto></Testto>
    </>
  );
}
