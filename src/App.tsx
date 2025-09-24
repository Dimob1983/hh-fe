import Header from "./components/Header";
import VacanciesList from "./components/VacanciesList";

function App() {
  return (
    <div>
      <Header />
      <main style={{ maxWidth: 800, margin: "0 auto", padding: 20 }}>
        <VacanciesList />
      </main>
    </div>
  );
}

export default App;
