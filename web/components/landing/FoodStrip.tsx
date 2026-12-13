import { Beef, Soup, Salad, Milk, Fish } from "lucide-react";
import { meals } from "@/lib/landingData";
export default function FoodStrip() {
  return (
    <section className="lpWrap lpSection">
      <h2>Food that fits where you live</h2>
      <p>
        Recipe ideas for your goal, from Filipino favorites to global meals.
      </p>
      <ul className="mealIdeas">
        {[Beef, Soup, Salad, Milk, Fish].map((Icon, i) => (
          <li key={meals[i]}>
            <Icon aria-hidden="true" />
            {meals[i]}
          </li>
        ))}
      </ul>
    </section>
  );
}
