import { useEffect, useState } from "react";
import axios from "axios";

type Smurf = {
  id: number;
  name: string;
};

const API_URL = import.meta.env.VITE_API_URL;

export function Smurfs() {
  const [smurfs, setSmurfs] = useState<Smurf[]>([]);
  useEffect(() => {
    const loadSmurfs = async () => {
      try {
        const { data } = await axios.get(`${API_URL}/smurfs`);
        console.log(data);
        setSmurfs(data);
      } catch (err) {
        console.log(err);
        alert("Something went wrong");
      }
    };
    loadSmurfs();
  }, []);
  return (
    <>
      <h1>Smurfs</h1>
      <ul>
        {smurfs.map((smurf) => {
          return <li key={smurf.id}>{smurf.name}</li>;
        })}
      </ul>
    </>
  );
}
