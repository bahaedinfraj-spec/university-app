import { useState } from "react"
function StudentForm({
    onAjouterEtudiant,
    etudiantAModifier,
    modifierEtudiant
}){
const [nom, setNom] = useState(etudiantAModifier?.nom || "");
const [prenom, setprenom] = useState(etudiantAModifier?.prenom || "");
const [email, setEmail] = useState(etudiantAModifier?.email || "");
const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
function handleSubmit(e){
    e.preventDefault();
    const nouvelEtudiant = {
        nom: nom,
        prenom: prenom,
        email: email,
        telephone: telephone,
        filiere: filiere,
    };

    if(etudiantAModifier){
        modifierEtudiant({
            ...etudiantAModifier,
            ...nouvelEtudiant,
        });
    }else{
        onAjouterEtudiant(nouvelEtudiant);
    }
}
 return(
    <form onSubmit={handleSubmit}>
        <label>Nom: </label>
        <input
            type="text"
            value={nom}
            onChange={(e) => setNom(e.target.value)}

        />
        <label>prenom: </label>
        <input
            type="text"
            value={prenom}
            onChange={(e) => setprenom(e.target.value)}
        />
        <label>email: </label>
        <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}

        />
        <label>Filiere: </label>
        <select value={filiere} onChange={(e) => setFiliere(e.target.value)}>
            <option value="">choisir une filiere</option>
            <option value="GLSI">GLSI</option>
            <option value="DSI">DSI</option>
            <option value="RSI">RSI</option>
        </select>
        <button type="submit">
            Ajouter
        </button>
        <button type="submit" className="btn-submit">
            {etudiantAModifier ? "modifier" : "ajouter"}

        </button>

    </form>
 )
}
export default StudentForm;
