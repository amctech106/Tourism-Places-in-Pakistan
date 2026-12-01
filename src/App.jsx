import { useState } from "react";
import {image} from "./assets/image.jpg"

const places = [
  { name: "Hunza Valley", city: "Hunza", province: "Gilgit-Baltistan" },
  { name: "Attabad Lake", city: "Hunza", province: "Gilgit-Baltistan" },
  { name: "Passu Cones", city: "Hunza", province: "Gilgit-Baltistan" },
  { name: "Skardu Valley", city: "Skardu", province: "Gilgit-Baltistan" },
  {
    name: "Deosai National Park",
    city: "Skardu",
    province: "Gilgit-Baltistan",
  },
  { name: "Fairy Meadows", city: "Chilas", province: "Gilgit-Baltistan" },
  { name: "Saiful Muluk Lake", city: "Naran", province: "Khyber Pakhtunkhwa" },
  { name: "Naran Valley", city: "Naran", province: "Khyber Pakhtunkhwa" },
  { name: "Swat Valley", city: "Mingora", province: "Khyber Pakhtunkhwa" },
  { name: "Kalam Valley", city: "Kalam", province: "Khyber Pakhtunkhwa" },
  { name: "Malam Jabba", city: "Swat", province: "Khyber Pakhtunkhwa" },
  { name: "Murree Hills", city: "Murree", province: "Punjab" },
  { name: "Nathia Gali", city: "Abbottabad", province: "Khyber Pakhtunkhwa" },
  { name: "Shogran Valley", city: "Mansehra", province: "Khyber Pakhtunkhwa" },
  {
    name: "Neelum Valley",
    city: "Muzaffarabad",
    province: "Azad Jammu and Kashmir",
  },
  { name: "Arang Kel", city: "Neelum", province: "Azad Jammu and Kashmir" },
  {
    name: "Ratti Gali Lake",
    city: "Neelum",
    province: "Azad Jammu and Kashmir",
  },
  { name: "Hingol National Park", city: "Lasbela", province: "Balochistan" },
  { name: "Gwadar Beach", city: "Gwadar", province: "Balochistan" },
  { name: "Ziarat Valley", city: "Ziarat", province: "Balochistan" },
  { name: "Gorakh Hill Station", city: "Dadu", province: "Sindh" },
  { name: "Mohenjo-daro", city: "Larkana", province: "Sindh" },
  { name: "Badshahi Mosque", city: "Lahore", province: "Punjab" },
  {
    name: "Margalla Hills",
    city: "Islamabad",
    province: "Islamabad Capital Territory",
  },
  { name: "Taxila Ruins", city: "Taxila", province: "Punjab" },
];

function App() {
  return (
    <div className=".main">
      <img src={image} alt="bgimage" />
      <h1>Beautiful Areas of Pakistan</h1>
      {places.map((item) => (
          <div className="innerDiv">
            <span className="names">Name: </span>
            <p>{item.name}</p>
            <span className="names">City: </span>
            <p>{item.city}</p>
          <span className="names">Provice: </span>
          <p>{item.province}</p>
          </div>
      ))}
    </div>
  );
}
export default App;
export {image}
