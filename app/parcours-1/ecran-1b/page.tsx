import Link from "next/link";
import Image from "next/image";

export default function Page() {

  // PARAMÈTRES DE L'ÉCRAN

  const question = "Donc dans ta réalité personnelle, seul ton corps peut produire la douleur ?";

  const illustration = "/image1b.webp";

  const lienOui = "/parcours-1/ecran-1c";
  const lienNon = "/parcours-1/ecran-1";


  return (
    <main className="decouverte-page">

      {/* BANDEAU ET NAVIGATION */}

      <header className="decouverte-header">

        <Link href="/" className="decouverte-navigation">
          Accueil
        </Link>

        <div className="decouverte-bandeau">
          <Image
            src="/images/bandeau.jpg"
            alt="Le corps ne suffit pas"
            fill
            sizes="420px"
          />
        </div>

        <Link
          href="/parcours-1/ecran-1"
          className="decouverte-navigation"
        >
          Écran 1
        </Link>

      </header>


      {/* QUESTION */}

      <h1 className="decouverte-question">
        {question}
      </h1>


      {/* ILLUSTRATION */}

      <div className="decouverte-illustration">
        <Image
          src={illustration}
          alt="Illustration de la question"
          fill
          unoptimized
          sizes="(max-width: 700px) 100vw, 700px"
        />
      </div>


      {/* BOUTONS DE RÉPONSE */}

      <div className="decouverte-reponses">

        <Link
          href={lienOui}
          className="decouverte-bouton decouverte-oui"
        >
          OUI
        </Link>

        <Link
          href={lienNon}
          className="decouverte-bouton decouverte-non"
        >
          NON
        </Link>

      </div>

    </main>
  );
}
