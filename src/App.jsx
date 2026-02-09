import MyNav from "./components/MyNav";
import MyFooter from "./components/MyFooter";
import Welcome from "./components/Welcome";
import BookList from "./components/BookList";
import horrors from "./assets/data/books/horror.json";
function App() {
  return (
    <>
      <MyNav></MyNav>
      <Welcome></Welcome>
      <BookList libri={horrors}></BookList>
      <MyFooter></MyFooter>
    </>
  );
}

export default App;
