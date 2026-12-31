import { useState } from "react";
import Aside from "./Aside";
export default function Information() {
    const [prenom, setPrenom] = useState("Sara");
    const [nom, setNom] = useState("El Amrani");
    const [email, setEmail] = useState("sara@example.org");
    const [tel, setTel] = useState("0612345678");
    const [date, setDate] = useState("2000-05-14");
    const [genre, setGenre] = useState("Femme");
    const [ville, setVille] = useState("Agadir");
    const [adresse, setAdresse] = useState("Quartier Dakhla");
    const [photo, setPhoto] = useState(null);
    const [previse, setPrevise] = useState(false);

    const villes = ["Agadir", "Casablanca", "Rabat", "Marrakech"];

    const reinitialiser = () =>{
        setPrenom("");
        setNom("");
        setEmail("");
        setTel("");
        setDate("");
        setGenre("");
        setVille("Agadir");
        setAdresse("");
        setPhoto(null);
        setPrevise(false);
    }

    const continuer = (e) =>{
        e.preventDefault();
        alert("Étape 1 validée");
    }

    return (
        <section className="carte">
            <Aside />
            <form onSubmit={continuer}>
                <p className="etape">ÉTAPE 01 / 04</p>
                <h1>Informations personnelles</h1>
                <p className="gris">Renseignez vos coordonnées pour commencer.</p>
                <div className="champs">
                    <label>Prénom</label>
                    <input type="text" value={prenom} onChange={(e) => setPrenom(e.target.value)} required />
                    <label>Nom</label>
                    <input type="text" value={nom} onChange={(e) => setNom(e.target.value)} required />
                    <p className="gris large">Nom complet · {prenom} {nom}</p>
                    <label>Adresse email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                    <label>Téléphone</label>
                    <input type="tel" value={tel} onChange={(e) => setTel(e.target.value)} required />
                    <label>Date de naissance</label>
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required />
                    <fieldset>
                        <legend>Genre</legend>
                        <div className="radios">
                            <input type="radio" name="genre" value="Homme" checked={genre === "Homme"} onChange={(e) => setGenre(e.target.value)} required /> Homme
                            <input type="radio" name="genre" value="Femme" checked={genre === "Femme"} onChange={(e) => setGenre(e.target.value)} /> Femme
                        </div>
                    </fieldset>
                    <label>Ville</label>
                    <select value={ville} onChange={(e) => setVille(e.target.value)}>
                        {villes.map((v, index) => (
                            <option key={index}>{v}</option>
                        ))}
                    </select>
                    <label>Adresse (facultatif)</label>
                    <textarea value={adresse} onChange={(e) => setAdresse(e.target.value)} />
                    <small>{adresse.length} / 200</small>
                    <label className="photo large">
                        <span>
                            Photo de profil (facultatif)
                            <small>{photo ? photo.name : "JPG ou PNG · 2 Mo maximum"}</small>
                        </span>
                    </label>
                    <input type="file" accept="image/*" onChange={e => setPhoto(e.target.files[0])} />
                </div>
                {previse && (
                    <div className="previs">
                        <button type="button" className="fermer" onClick={() => setPrevise(false)}>✕ Fermer</button>
                        <p>{prenom} {nom}</p>
                        <p>{email} - {tel}</p>
                        <p>{date} - {genre}</p>
                        <p>{ville} - {adresse}</p>
                    </div>
                )}
                <div className="actions">
                    <button type="button" onClick={reinitialiser}>Réinitialiser</button>
                    <button type="button" onClick={() => setPrevise(!previse)}>Prévisualiser</button>
                    <button type="submit" className="continuer">Continuer</button>
                </div>
            </form>
        </section>
    );
}