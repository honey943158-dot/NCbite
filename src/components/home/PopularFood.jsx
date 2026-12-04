import SectionHeading from '../ui/SectionHeading.jsx'
import FoodCard from './FoodCard.jsx'
import { popularFoods } from '../../data/demoData.js'

export default function PopularFood() {
  return (
    <section id="popular" className="scroll-mt-20 border-y border-white/5 bg-ink-900/60 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Trending on campus"
          title="What everyone's ordering"
          subtitle="The dishes students keep coming back for this week."
        />

        <div className="mt-10 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-4">
          {popularFoods.map((food) => (
            <FoodCard key={food.id} food={food} />
          ))}
        </div>
      </div>
    </section>
  )
}
