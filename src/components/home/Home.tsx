import { useRef } from "react"
import DineoutOption from "./dineout/DineoutOption"
import FoodOption from "./food/FoodOption"
import { Footer } from "./Footer"
import GroceryOption from "./grocery/GroceryOption"
import Header from "./Header"

export const Home = () => {
  const searchRef=useRef<HTMLInputElement|null>(null)
  return (
    <div>
        <Header searchRef={searchRef}/>
        <div className="w-full">
          <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <FoodOption />
          </section>

          <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <GroceryOption />
          </section>

          <section className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
            <DineoutOption />
          </section>
        </div>
        <Footer searchRef={searchRef}/>
    </div>
  )
}
