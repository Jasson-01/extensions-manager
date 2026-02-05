import { useState } from "react"
import { Header } from "./components/Header"
import { Filters } from "./components/Filters"
import { CardsContainer } from "./components/CardsContainer"

function App() {
  
  const [filter, setFilter] = useState("All"); //maneja 3 valores: "All", "Active", "Inactive"

  return (
    
    <> {/*A estos elementos se les llama fragmentos y son funciones que devuelven un HTML.*/}
    <main className="flex flex-col items-center min-h-screen light-gradient dark:dark-gradient">
      <section className="w-[343px] my-6 md:w-[672px] xl:w-[1170px]">
        <Header></Header>
        <Filters filter={filter} setFilter={setFilter}></Filters>
        <CardsContainer filter={filter}></CardsContainer>
      </section>
    </main>
    </>
  )
}

export default App
