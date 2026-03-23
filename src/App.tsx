import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

const mockData = [
  { id: 1, name: "Sai", points: 120 },
  { id: 2, name: "Rahul", points: 95 },
  { id: 3, name: "Anjali", points: 140 },
  { id: 4, name: "Kiran", points: 80 },
  { id: 5, name: "Meena", points: 110 },
  { id: 6, name: "Arjun", points: 150 },
  { id: 7, name: "Priya", points: 130 },
  { id: 8, name: "Vikram", points: 70 },
  { id: 9, name: "Sneha", points: 160 },
  { id: 10, name: "Ravi", points: 100 },
  { id: 11, name: "Pooja", points: 85 },
  { id: 12, name: "Manoj", points: 125 },
];

function App() {
  const [data, setData] = useState(mockData);
  const [sortBy, setSortBy] = useState<null | string>(null);

  // const fetchData = async () => {
  //   try {
  //     const data = await fetch(mockData);
  //     const respose = await data.json();

  //     setData(respose);
  //   } catch (err) {
  //   } finally {
  //   }
  // };

  // useEffect(() => {
  //   fetchData();
  // }, []);

  const sortedData = () => {
    if (!sortBy) return data;

    return [...data].sort((a: any, b: any) => {
      return sortBy === "asc" ? a.points - b.points : b.points - a.points;
    });
  };

  const handleSortPoints = () => {
    console.log("handle");
    setSortBy((prev) => (prev === "asc" ? "desc" : "asc"));
  };

  return (
    <div>
      <h1>Table</h1>

      <table border={1} cellPadding={10} cellSpacing={0}>
        <thead>
          <tr>
            <td>Name</td>
            <td>Table</td>
            <td onClick={handleSortPoints}>Points</td>
          </tr>
        </thead>

        <tbody>
          {sortedData().map((data) => {
            return (
              <tr key={data.id}>
                <td>{data.id}</td>
                <td>{data.name}</td>
                <td>{data.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default App;
