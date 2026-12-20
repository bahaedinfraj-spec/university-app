import { useState } from "react";
import "./StudentForm.css";

function StudentForm({
  onAjouterEtudiant,
  etudiantAModifier,
  onModifierEtudiant,
}) {
  const [nom, setNom] = useState(etudiantAModifier?.nom || "");
  const [prenom, setPrenom] = useState(etudiantAModifier?.prenom || "");
  const [email, setEmail] = useState(etudiantAModifier?.email || "");
  const [telephone, setTelephone] = useState(etudiantAModifier?.telephone || "");
  const [filiere, setFiliere] = useState(etudiantAModifier?.filiere || "");
  const [anneeEtude, setAnneeEtude] = useState(
    etudiantAModifier?.anneeEtude || ""
  );
  const [groupe, setGroupe] = useState(etudiantAModifier?.groupe || "");
  const [ville, setVille] = useState(etudiantAModifier?.ville || "");
  const [image, setImage] = useState(etudiantAModifier?.image || "");

  const [erreurs, setErreurs] = useState({});

  function validerFormulaire() {
    const nouvellesErreurs = {};

    if (!nom.trim()) {
      nouvellesErreurs.nom = "Le nom est obligatoire.";
    }

    if (!prenom.trim()) {
      nouvellesErreurs.prenom = "Le prénom est obligatoire.";
    }

    if (!email.trim()) {
      nouvellesErreurs.email = "L'email est obligatoire.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nouvellesErreurs.email = "Format d'email invalide.";
    }

    if (!telephone.trim()) {
      nouvellesErreurs.telephone = "Le téléphone est obligatoire.";
    }

    if (!filiere.trim()) {
      nouvellesErreurs.filiere = "La filière est obligatoire.";
    }

    setErreurs(nouvellesErreurs);
    return Object.keys(nouvellesErreurs).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (!validerFormulaire()) {
      return;
    }

    const donneesEtudiant = {
      nom: nom.trim(),
      prenom: prenom.trim(),
      email: email.trim(),
      telephone: telephone.trim(),
      filiere: filiere.trim(),
      anneeEtude: anneeEtude.trim(),
      groupe: groupe.trim(),
      ville: ville.trim(),
      image,
    };

    if (etudiantAModifier) {
      onModifierEtudiant({
        ...etudiantAModifier,
        ...donneesEtudiant,
      });
    } else {
      onAjouterEtudiant(donneesEtudiant);
      setNom("");
      setPrenom("");
      setEmail("");
      setTelephone("");
      setFiliere("");
      setAnneeEtude("");
      setGroupe("");
      setVille("");
      setImage("");
      setErreurs({});
    }
  }

  return (
    <form onSubmit={handleSubmit} className="student-form" noValidate>
      <h2>
        {etudiantAModifier ? "Modifier l'étudiant" : "Ajouter un étudiant"}
      </h2>

      <div className="form-group">
        <label htmlFor="nom">Nom :</label>
        <input
          id="nom"
          name="nom"
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Saisir le nom"
          required
        />
        {erreurs.nom && <p className="error-msg">{erreurs.nom}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="prenom">Prénom :</label>
        <input
          id="prenom"
          name="prenom"
          type="text"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          placeholder="Saisir le prénom"
          required
        />
        {erreurs.prenom && <p className="error-msg">{erreurs.prenom}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="email">Email :</label>
        <input
          id="email"
          name="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="exemple@email.com"
          required
        />
        {erreurs.email && <p className="error-msg">{erreurs.email}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="telephone">Téléphone :</label>
        <input
          id="telephone"
          name="telephone"
          type="tel"
          value={telephone}
          onChange={(e) => setTelephone(e.target.value)}
          placeholder="+216 XX XXX XXX"
          required
        />
        {erreurs.telephone && <p className="error-msg">{erreurs.telephone}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="filiere">Filière :</label>
        <select
          id="filiere"
          name="filiere"
          value={filiere}
          onChange={(e) => setFiliere(e.target.value)}
          required
        >
          <option value="">Choisir une filière</option>
          <option value="Génie Logiciel et Systèmes d'Information">
            GLSI
          </option>
          <option value="Licence Computer Science">LCS</option>
          <option value="Licence Business Computing">LBC</option>
          <option value="DSI">DSI</option>
          <option value="RSI">RSI</option>
        </select>
        {erreurs.filiere && <p className="error-msg">{erreurs.filiere}</p>}
      </div>

      <div className="form-group">
        <label htmlFor="anneeEtude">Année d'étude :</label>
        <input
          id="anneeEtude"
          name="anneeEtude"
          type="text"
          value={anneeEtude}
          onChange={(e) => setAnneeEtude(e.target.value)}
          placeholder="Ex: 2ème année"
        />
      </div>

      <div className="form-group">
        <label htmlFor="groupe">Groupe :</label>
        <input
          id="groupe"
          name="groupe"
          type="text"
          value={groupe}
          onChange={(e) => setGroupe(e.target.value)}
          placeholder="Ex: GLSI 2"
        />
      </div>

      <div className="form-group">
        <label htmlFor="ville">Ville :</label>
        <input
          id="ville"
          name="ville"
          type="text"
          value={ville}
          onChange={(e) => setVille(e.target.value)}
          placeholder="Ex: Mahdia"
        />
      </div>

      <div className="form-group">
        <label htmlFor="image">Image :</label>
        <input
          id="image"
          name="image"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const fichier = e.target.files[0];
            if (fichier) {
              setImage(URL.createObjectURL(fichier));
            }
          }}
        />
      </div>

      <button type="submit" className="btn-submit">
        {etudiantAModifier ? "Modifier" : "Ajouter"}
      </button>
    </form>
  );
}

export default StudentForm;