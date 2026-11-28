import { useState, useEffect } from "react"
import { Link } from "react-router";
import { backendAPI } from "../libs/var";

export default function ArmorPage() {
  const [armor, setArmor] = useState([]);


  // fetch armor
  useEffect(() => {
    async function fetchArmor() {
      const response = await fetch(`${backendAPI}armors`)

      const data = await response.json();
      console.log(data)
      setArmor(data);
    }
  
    fetchArmor();
  }, [])
  return (
          <section className="container">
          <h1>Armor</h1>
      <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quidem tempora, omnis accusantium odio eius iure autem doloremque ratione quam nam. Adipisci, minima. Repellendus inventore reprehenderit atque id, consequuntur illum architecto?</p>
      <div className="row row-cols-2 g-4 mb-5">
        {armor.map(armor => (
      <div className="col" key={armor.id}>
          <div className="card h-100">
              <div className="card-body">
                <h3 className="h5">{armor.name}</h3>
              </div>
              <div className="card-footer">
                <Link to="">Dettaglio</Link>
              </div>
        </div>
        </div>
        ))}
  
      </div>
    </section>
  )
}