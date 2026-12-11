import { toast } from "react-toastify";
import { backendAPI } from "../../libs/var";

async function DeleteArmor(e, id, navigate, getAccessTokenSilently) {
  e.preventDefault();

  const conferma = window.confirm(
    "Sei sicuro di voler eliminare questa armatura?",
  );

  if (conferma === false) return;

  try {
    const token = await getAccessTokenSilently();
    // Chiamata HTTP DELETE
    const response = await fetch(`${backendAPI}armors/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    // Controllo degli errori HTTP
    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("Armatura non trovata");
      } else if (response.status === 401) {
        throw new Error("Non sei autorizzato a eliminare questa armatura");
      } else {
        throw new Error("Operazione non disponibile. Riprova più tardi.");
      }
    }

    // Se la cancellazione è riuscita
    navigate("/armor");
    toast.success("Armatura eliminata correttamente");
  } catch (error) {
    // Gestione degli errori
    toast.error(error.message);
  }
}

export default DeleteArmor;
