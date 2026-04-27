//Reusable Card Component
function CompanionCard({ name, animal, imagePath, drink, orderNote, mood }) {
  return (
    <div className="companion-card">
      <img src={imagePath} alt={animal} className="customer-image" />
      <div className="customer-name">{name}</div>
      <div className="customer-animal">{animal}</div>
      <div className="drink">☕️ {drink}</div>
      <div className="order-note">"{orderNote}"</div>
      <div className="mood">{mood}</div>
    </div>
  );
}

//Main app component
function App() {
  return (
    <div>
      <div className="cafe-header">
        <h1>
          <span>☕</span> Café Companions <span>🍰</span>
        </h1>
        <p>cozy drinks & tiny friends</p>
      </div>

      <div className="card-grid">
        <CompanionCard
          name="Maple"
          animal="Bear"
          imagePath="images/bear.png"
          drink="Honey Oat Latte"
          orderNote="Extra sweet, please"
          mood="Cozy 🍂"
        />

        <CompanionCard
          name="Mochi"
          animal="Bunny"
          imagePath="images/bunny.png"
          drink="Matcha Latte"
          orderNote="Extra foam"
          mood="Sleepy 😴"
        />

        <CompanionCard
          name="Choco"
          animal="Capibara"
          imagePath="images/capibara.png"
          drink="Warm Chai"
          orderNote="Not too hot"
          mood="Chill 🧘"
        />

        <CompanionCard
          name="Finn"
          animal="Dog"
          imagePath="images/dog.png"
          drink="Puppuccino"
          orderNote="Extra whipped cream"
          mood="Energetic ⚡"
        />

        <CompanionCard
          name="Daisy"
          animal="Duck"
          imagePath="images/duck.png"
          drink="Peach Tea"
          orderNote="Add honey"
          mood="Quirky 🦆"
        />

        <CompanionCard
          name="Lily"
          animal="Frog"
          imagePath="images/frog.png"
          drink="Mint Matcha"
          orderNote="Extra cold"
          mood="Calm 🍃"
        />
      </div>
    </div>
  );
}

// Render to page
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />)
