import "./App.css";

function Header( { name, year }: { name: string, year: number } ) {
	return (
		<header>
			<h1>{name}'s Kitchen!!</h1>
			<p>Copyrights {year}</p>
		</header>
	)
}

function App() {
	return (
		<>
			<Header name="Alex" year={new Date().getFullYear()} />
			<main>
				<h2>We serve the most delicious food around</h2>
			</main>
		</>
	);
}

export default App;
