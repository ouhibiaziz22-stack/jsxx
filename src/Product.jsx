import React from "react";

const firstName = "Aziz";

const product = {
  name: "Smartphone XYZ",
  price: "$799",
  description: "A high-end smartphone with excellent camera and performance.",
  image: "https://via.placeholder.com/300x200" 
};

const Name = () => <h2 className="mb-md">{product.name}</h2>;
const Price = () => <h3 className="text-success font-bold mb-md">{product.price}</h3>;
const Description = () => <p className="text-secondary mb-lg">{product.description}</p>;
const Image = () => (
  <img
    src={product.image}
    alt={product.name}
    style={{ width: "100%", borderRadius: "var(--radius-lg)", marginBottom: "var(--spacing-lg)" }}
  />
);

const App = () => {
  return (
    <div className="app-container">
      <div className="container container-sm">
        <div className="mt-lg">
          <div className="card">
            <Image />
            <Name />
            <Price />
            <Description />
            <button className="btn btn-primary w-full">
              Add to Cart
            </button>
          </div>

          <div className="card mt-lg p-lg text-center">
            {firstName ? (
              <>
                <h3 className="mb-lg">Hello, {firstName}! 👋</h3>
                <img
                  src="https://via.placeholder.com/100"
                  alt="Greeting"
                  style={{ borderRadius: "50%", width: "100px", height: "100px" }}
                />
                <p className="text-secondary mt-md">Welcome to our store</p>
              </>
            ) : (
              <h3>Hello, there! 👋</h3>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
