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


function Main( { dishes }: { dishes: string[] } ) {
	return (
		<ul>
			{dishes.map((dish, index) => (
				<li style={{ listStyleType: "none" }} key={index}>{dish}</li>
			))}
		</ul>
	)
}

function App() {
	return (
		<>
			<Header name="Alex" year={new Date().getFullYear()} />
			<Main dishes={items}/>
		</>
	);
}

export default App;
