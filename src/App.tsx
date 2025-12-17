import { useState } from "react";
import "./App.css";
import chef from "./images/chef.jpg";

function Header({ name, year }: { name: string; year: number }) {
	return (
		<header>
			<h1>{name}'s Kitchen!!</h1>
			<p>Copyrights {year}</p>
		</header>
	);
}

const items = [
	"Macroni and Cheese",
	"Salmon and Potatoes",
	"Tofu with Vegetables",
	"Minestrones Soup",
];

const dishObjects = items.map((dish, index) => ({
	id: index,
	title: dish,
}));

function Main({ dishes }: { dishes: { id: number; title: string }[] }) {
	return (
		<>
			<div>
				<h2>Welcome to this beautiful restaurant!</h2>
			</div>
			<main>
				<img
					src={chef}
					// src="https://placehold.co/300"
					alt="chef"
					height={300}
					style={{ borderRadius: "50%", margin: "10px" }}
				/>
				<ul>
					{dishes.map((dish) => (
						<li style={{ listStyleType: "none" }} key={dish.id}>
							{dish.title}
						</li>
					))}
				</ul>
			</main>
		</>
	);
}

function App() {
	const [status, setStatus] = useState(true);
	
	return (
		<>
			<h1>The restaurant is currently {status ? "Open" : "Closed"}.</h1>
			<button onClick={() => setStatus(!status)}>{status ? "Close" : "Open"} Restaurant</button>
			<Header name="Alex" year={new Date().getFullYear()} />
			<Main dishes={dishObjects} />
		</>
	);
}

export default App;
