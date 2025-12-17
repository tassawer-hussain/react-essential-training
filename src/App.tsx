import { useState, useEffect, useReducer } from "react";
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

function Main({ dishes, openStatus, onStatus }: { dishes: { id: number; title: string }[], openStatus: boolean, onStatus: (status: boolean) => void }) {
	return (
		<>
			<div>
				<button onClick={() => onStatus(true)}>
					I want to be open
				</button>
				<h2>Welcome to this beautiful restaurant! { openStatus ? "Open" : "Closed" }</h2>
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
	// const [status, setStatus] = useState(true);
	const [status, toggle] = useReducer((status) => ! status, true);

	useEffect(() => {
		console.log(`The restaurant is now ${status ? "Open" : "Closed"}.`)
	}, [status]);
	return (
		<>
			<h1>The restaurant is currently {status ? "Open" : "Closed"}.</h1>
			<button onClick={toggle}>{status ? "Close" : "Open"} Restaurant</button>
			<Header name="Alex" year={new Date().getFullYear()} />
			<Main
				dishes={dishObjects}
				openStatus={status}
				onStatus={toggle}
				/>
		</>
	);
}

export default App;
