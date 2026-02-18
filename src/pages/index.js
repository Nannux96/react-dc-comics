import Header from "./components/Header";
import Footer from "./components/Footer";
import ComicsList from "./components/ComicsList";

import comics from "@/data/comics"

export default function Home() {
  return (
    <>
    <Header />

    <ComicsList comics={comics}/>
    
    <Footer />
    </>
  );
}
