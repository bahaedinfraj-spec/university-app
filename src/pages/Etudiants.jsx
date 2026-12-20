import { useState, useContext } from "react";
import "./Etudiants.css";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard";
import StudentForm from "../components/StudentForm";

function Etudiants() {
  const {
    etudiants,
    ajouterEtudiant,
    supprimerEtudiant,
    modifierEtudiant,
  } = useContext(StudentContext);

  const [recherche, setRecherche] = useState("");
  const [etudiantAModifier, setEtudiantAModifier] = useState(null);
  const [afficherFormulaire, setAfficherFormulaire] = useState(false);

  function handleAjouter(nouvelEtudiant) {
    ajouterEtudiant(nouvelEtudiant);
    setAfficherFormulaire(false);
  }

  function handleSelectionModification(etudiant) {
    setEtudiantAModifier(etudiant);
    setAfficherFormulaire(true);
  }

  function handleEnregistrerModification(etudiantModifie) {
    modifierEtudiant(etudiantModifie);
    setEtudiantAModifier(null);
    setAfficherFormulaire(false);
  }

  function handleSupprimer(id) {
    supprimerEtudiant(id);
    if (etudiantAModifier?.id === id) {
      setEtudiantAModifier(null);
    }
  }

  const etudiantsFiltres = etudiants.filter((etudiant) =>
    etudiant.filiere.toLowerCase().includes(recherche.toLowerCase())
  );

  return (
    <section className="etudiants-page">
      <h1>Gestion des étudiants</h1>

      <div className="actions">
        <button
          onClick={() => {
            setEtudiantAModifier(null);
            setAfficherFormulaire((prev) => !prev);
          }}
        >
          {afficherFormulaire ? "Fermer le formulaire" : "Ajouter un étudiant"}
        </button>

        <input
          type="text"
          placeholder="Rechercher par filière..."
          value={recherche}
          onChange={(e) => setRecherche(e.target.value)}
        />
      </div>

      {afficherFormulaire && (
        <StudentForm
          key={etudiantAModifier ? etudiantAModifier.id : "nouveau"}
          onAjouterEtudiant={handleAjouter}
          etudiantAModifier={etudiantAModifier}
          onModifierEtudiant={handleEnregistrerModification}
        />
      )}

      <div className="container">
        {etudiantsFiltres.map((etudiant) => (
          <StudentCard
            key={etudiant.id}
            etudiant={etudiant}
            onSupprimer={handleSupprimer}
            onModifier={handleSelectionModification}
          />
        ))}
      </div>
    </section>
  );
}

export default Etudiants;