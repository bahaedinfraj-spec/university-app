import { useState } from "react";
import { Link } from "react-router-dom";
import "./StudentCard.css";

function StudentCard({ etudiant, onSupprimer, onModifier }) {
  const [coordonneesVisibles, setCoordonneesVisibles] = useState(false);

  function basculerCoordonnees() {
    setCoordonneesVisibles(!coordonneesVisibles);
  }

  const ville = etudiant.ville || "Non renseignée";

  return (
    <div className="card">
      {etudiant.image && (
        <img src={etudiant.image} alt={`Photo de ${etudiant.prenom}`} />
      )}
      <h2>Fiche étudiant</h2>

      <p>
        <strong>Nom & Prénom :</strong> {etudiant.prenom} {etudiant.nom}
      </p>

      {coordonneesVisibles && (
        <>
          <p>
            <strong>Email :</strong> {etudiant.email}
          </p>
          <p>
            <strong>Téléphone :</strong> {etudiant.telephone}
          </p>
        </>
      )}

      <p>
        <strong>Filière :</strong> {etudiant.filiere}
      </p>
      <p>
        <strong>Année :</strong> {etudiant.anneeEtude}
      </p>
      <p>
        <strong>Groupe :</strong> {etudiant.groupe}
      </p>
      <p>
        <strong>Ville :</strong> {ville}
      </p>

      <div className="card-actions">
        <button onClick={basculerCoordonnees}>
          {coordonneesVisibles
            ? "Masquer les coordonnées"
            : "Afficher les coordonnées"}
        </button>

        <Link to={`/etudiants/${etudiant.id}`} className="btn-details">
          Détails
        </Link>

        <a href={`mailto:${etudiant.email}`} className="btn-contact">
          Contacter
        </a>

        <button onClick={() => onModifier(etudiant)}>Modifier</button>
        <button onClick={() => onSupprimer(etudiant.id)}>Supprimer</button>
      </div>
    </div>
  );
}

export default StudentCard;