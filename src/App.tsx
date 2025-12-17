import "./App.css";

function Header( { name, year }: { name: string, year: number } ) {
	return (
		<header>
			<h1>{name}'s Kitchen!!</h1>
			<p>Copyrights {year}</p>
		</header>
	)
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


function Main( { dishes }: { dishes: { id: number, title: string }[] } ) {
	return (
		<ul>
			{dishes.map((dish) => (
				<li style={{ listStyleType: "none" }} key={dish.id}>{dish.title}</li>
			))}
		</ul>
	)
}

function App() {
	return (
		<>
			<Header name="Alex" year={new Date().getFullYear()} />
			<Main dishes={dishObjects}/>
		</>
	);
}

export default App;
