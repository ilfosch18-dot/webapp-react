import { useNavigate, useParams } from "react-router"
import { useState, useEffect } from "react"
import { backendAPI } from "../libs/var";
import Alert from "../components/ui/Alert";


export default function SingleArmorPage() {
    const { id } = useParams()
    const [armor, setArmor] = useState(null);
    const [error, setError] = useState('')
    const navigate = useNavigate();

    useEffect(() => {
        async function fetchArmor() {
            try {
                const response = await fetch(`${backendAPI}armors/${id}`);
                if (!response.ok) {
                    if (response.status === 404 || response.status === 400) {
                        navigate('/notfound')
                        return;
                    } else {
                    throw new Error('Errore nel fetching dei dati, riprova più tardi');
                    }
                }
            const data = await response.json();
            console.log(data)
            setArmor(data);
            } catch (e){
                console.log(e.message);
                setError(e.message);
        }
        }
        fetchArmor();
    }, [id, navigate])
    

    return (
        <section className="container">
            {error !== '' && (<Alert type="danger">
                {error}</Alert>)}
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