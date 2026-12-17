
import { useDispatch, useSelector } from "react-redux";
import { addToCart, selectCartItems } from "./CartSlice.jsx";
import { categories } from "./data/plants.js";

export default function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);

  const addedIds = new Set(cartItems.map(item => item.id));

  return (
    <main className="page-shell">
      <header className="page-heading">
        <p className="eyebrow">FIND YOUR NEW FAVOURITE</p>
        <h1>Shop houseplants</h1>
        <p>
          Thoughtfully selected greenery for every room
          and every kind of plant parent.
        </p>
      </header>

      {categories.map(category => (
        <section className="plant-category" key={category.name}>
          <h2>{category.name}</h2>

          <div className="plant-grid">
            {category.plants.map(plant => {
              const added = addedIds.has(plant.id);

              return (
                <article className="plant-card" key={plant.id}>
                  <img src={plant.image} alt={plant.name} />

                  <div className="plant-card-content">
                    <h3>{plant.name}</h3>
                    <p>{plant.description}</p>

                    <div className="plant-card-bottom">
                      <strong>${plant.price.toFixed(2)}</strong>

                      <button
                        disabled={added}
                        onClick={() => dispatch(addToCart(plant))}
                      >
                        {added ? "Added" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ))}
    </main>
  );
}
