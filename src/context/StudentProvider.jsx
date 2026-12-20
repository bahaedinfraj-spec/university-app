import { useState } from "react";
import { StudentContext } from "./StudentContext";
import { initialEtudiants } from "../data/student";

export function StudentProvider({ children }) {
  const [etudiants, setEtudiants] = useState(initialEtudiants);

  function ajouterEtudiant(nouvelEtudiant) {
    const etudiantAvecId = {
      ...nouvelEtudiant,
      id: Date.now(),
    };
    setEtudiants((anciensEtudiants) => [...anciensEtudiants, etudiantAvecId]);
  }

  function supprimerEtudiant(id) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.filter((etudiant) => etudiant.id !== id)
    );
  }

  function modifierEtudiant(etudiantModifie) {
    setEtudiants((anciensEtudiants) =>
      anciensEtudiants.map((etudiant) =>
        etudiant.id === etudiantModifie.id
          ? { ...etudiantModifie, id: etudiant.id }
          : etudiant
      )
    );
  }

  return (
    <StudentContext.Provider
      value={{
        etudiants,
        setEtudiants,
        ajouterEtudiant,
        supprimerEtudiant,
        modifierEtudiant,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}