
export default function Aside() {
    const etapes = ["Profil personnel", "Connexion", "Formation", "Confirmation"];
    return (
        <aside>
            <p className="espace">ESPACE CANDIDAT</p>
            <h2>Inscription<br />en ligne</h2>
            <ol>
                {etapes.map((etape, index) => (
                    <li key={index} className={index === 0 ? "actif" : ""}>
                        <b>{index + 1}</b> {etape}
                    </li>
                ))}
            </ol>
        </aside>
    );
}