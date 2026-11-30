import { useParams } from "react-router"
import { useState, useEffect } from "react"
import { backendAPI } from "../libs/var";


export default function SingleArmorPage() {
    const { id } = useParams()
    const [armor, setArmor] = useState(null);

    useEffect(() => {
        async function fetchArmor() {
            const response = await fetch(`${backendAPI}armors/${id}`);
            const data = await response.json();
            console.log(data)
            setArmor(data);
        }
        fetchArmor();
    }, [id])
    

    return (
        <section className="container">
            {armor !== null && (
                <div className="row g-4">

                    {/* Prima colonna */}
                    <div className="col-md-6">
                        <h1>{armor.name}</h1>
                        <div className="badge text-bg-warning mb-3">
                            {armor.category.name}
                        </div>
                        <p>{armor.description}</p>
                    </div>

                    {/* Seconda colonna */}
                    <div className="col-md-6">
                        {/* qui inserirò l'immagine dell'armatura */}
                    </div>

                </div>
            )}
        </section>
    )
}