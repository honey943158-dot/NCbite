import { useState } from 'react'
import SectionHeading from '../ui/SectionHeading.jsx'
import Reveal from '../ui/Reveal.jsx'
import FoodCard from './FoodCard.jsx'
import DishModal from '../menu/DishModal.jsx'
import { popularFoods } from '../../data/demoData.js'

export default function PopularFood() {
  const [dish, setDish] = useState(null)

  return (
    <section id="popular" className="scroll-mt-20 border-y border-white/5 bg-ink-900/60 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trending on campus"
          title="What everyone's ordering"
          subtitle="The dishes students keep coming back for this week. Tap one for details."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {popularFoods.map((food, i) => (
            <Reveal key={food.key} delay={(i % 4) * 80} className="h-full">
              <FoodCard food={food} onOpen={setDish} showCafe />
            </Reveal>
          ))}
        </div>
      </div>

      <DishModal dish={dish} onClose={() => setDish(null)} linkToCafe />
    </section>
  )
}
