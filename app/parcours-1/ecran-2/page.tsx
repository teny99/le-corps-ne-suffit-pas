import Link from "next/link";
import Image from "next/image";

export default function Page() {

  // PARAMÈTRES DE L'ÉCRAN

  const question = "Je viens de me cogner. Mais tu dois le savoir puisque tu es présentement en train d’avoir mal à mon corps. Mais où exactement ?";

  const illustration = "/corps.webp";

  const zones = [
    { nom: "Cerveau", top: "6%", left: "49.7%" },
    { nom: "Cœur", top: "27%", left: "52%" },
    { nom: "Main", top: "50.5%", left: "38.3%" },
    { nom: "Genou", top: "66.5%", left: "53.6%" },
  ];


  return (
    <main className="decouverte-page">

      {/* BANDEAU ET NAVIGATION */}

      <header className="decouverte-header">

        <Link href="/" className="decouverte-navigation">
          Accueil
        </Link>

        <div className="decouverte-bandeau">
          <Image
            src="/bandeau.jpg"
            alt="Le corps ne suffit pas"
            fill
            sizes="420px"
          />
        </div>

        <Link
          href="/parcours-1/ecran-1"
          className="decouverte-navigation"
        >
          Parcours
        </Link>

      </header>


      {/* QUESTION */}

      <h1 className="decouverte-question">
        {question}
      </h1>


      {/* CORPS HUMAIN INTERACTIF */}

      <div className="corps-interactif">
        <Image
          src={illustration}
          alt="Dessin du corps humain vu de face"
          width={960}
          height={540}
          className="corps-image"
          unoptimized
        />

        {zones.map((zone) => (
          <Link
            key={zone.nom}
            href="/parcours-1/ecran-3"
            className="zone-corps"
            style={{ top: zone.top, left: zone.left }}
            aria-label={zone.nom}
            title={zone.nom}
          />
        ))}
      </div>

    </main>
  );
}
