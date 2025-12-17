import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// const animals = [ "giraffe", "zebra", "bear" ];

// console.log(animals[0]);
// console.log(animals[1]);
// console.log(animals[2]);

// const [first, second, third] = animals;
// console.log(first);
// console.log(second);
// console.log(third);

// const [, , thirdAnimal] = animals;
// console.log(thirdAnimal);

createRoot(document.getElementById("root")!).render(
	<StrictMode>
		<App />
	</StrictMode>
);
