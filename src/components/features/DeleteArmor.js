import { toast } from "react-toastify";
import { backendAPI } from "../../libs/var";

async function DeleteArmor(e, id, navigate) {
  e.preventDefault();
  const conferma = window.confirm(
    "Sei sicuro di voler eliminare questa armatura?",
  );
  if (conferma === false) return;
  const response = await fetch(`${backendAPI}armors/${id}`, {
    method: "DELETE",
  });
  if (response.ok) {
    navigate("/armor");
    toast.success("Armatura distrutta");
  }
}

export default DeleteArmor;
