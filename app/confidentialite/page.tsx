import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { Logo } from '../components/ui';
import { CONTACT_EMAIL, LEGAL_UPDATED, RETENTION_DAYS, SHOP_NAME } from '@/lib/site';

export const metadata: Metadata = {
    title: `${SHOP_NAME} · Mentions légales et confidentialité`,
    description: 'Qui édite le site, qui l’héberge, et ce que deviennent tes coordonnées quand tu réserves.',
};

// Une rubrique = un ticket clair, dans le style du site
function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="notched bg-ticket text-navy px-6 py-6 sm:px-8">
            <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-red">{title}</h2>
            <div className="mt-4 space-y-3 text-[15px] leading-relaxed">{children}</div>
        </section>
    );
}

function Row({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="grid sm:grid-cols-[150px_1fr] gap-x-4 gap-y-1 py-3 border-t-2 border-dashed border-navy/20 first:border-t-0 first:pt-0 last:pb-0">
            <dt className="font-bold">{label}</dt>
            <dd>{children}</dd>
        </div>
    );
}

export default function PrivacyPage() {
    const contact = CONTACT_EMAIL
        ? <>écris à <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline underline-offset-4">{CONTACT_EMAIL}</a>.</>
        : <>annule ton rendez-vous depuis <Link href="/mes-rdv" className="font-bold underline underline-offset-4">Mes RDV</Link> : tes coordonnées sont effacées immédiatement.</>;

    return (
        <div className="min-h-dvh overflow-x-clip">
            <header className="safe-top sticky top-0 z-40 bg-navy text-paper">
                <div className="max-w-2xl mx-auto px-5 h-14 flex items-center justify-between">
                    <Logo light />
                    <Link href="/" className="flex items-center gap-2 text-sm font-bold min-h-10 px-2 hover:text-gold transition">
                        <ArrowLeft size={16} /> Réserver
                    </Link>
                </div>
            </header>

            <main id="contenu" className="max-w-2xl mx-auto px-5 py-10 pb-24 space-y-6">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">Transparence</p>
                    <h1 className="font-slab text-[32px] sm:text-5xl leading-none mt-1">Mentions légales et confidentialité</h1>
                </div>

                <Section title="En bref">
                    <p className="font-bold">Tes coordonnées servent uniquement à gérer ton rendez-vous. Elles ne sont ni vendues, ni partagées, ni utilisées pour de la publicité.</p>
                    <p>Pas de compte, pas de cookie publicitaire, pas d’outil de statistiques. Tes coordonnées sont effacées dès que tu annules, et automatiquement {RETENTION_DAYS} jours après ton rendez-vous.</p>
                </Section>

                <Section title="Mentions légales">
                    <dl>
                        <Row label="Éditeur">
                            Site personnel édité à titre non professionnel et sans activité commerciale. Conformément à l’article 1-1 de la loi n° 2004-575 du 21 juin 2004 pour la confiance dans l’économie numérique (LCEN), les informations d’identification de l’éditeur ont été communiquées à l’hébergeur.
                        </Row>
                        <Row label="Hébergeur">
                            Vercel Inc.<br />440 N Barranca Ave #4133, Covina, CA 91723, États-Unis<br />Téléphone : +1 559 288 7060<br />
                            <a href="https://vercel.com" rel="noopener" className="underline underline-offset-4">vercel.com</a>
                        </Row>
                        <Row label="Démo">
                            La page <Link href="/demo" className="underline underline-offset-4">Démo</Link> fonctionne avec des données fictives, entièrement dans ton navigateur : rien n’y est enregistré.
                        </Row>
                    </dl>
                </Section>

                <Section title="Tes données quand tu réserves">
                    <dl>
                        <Row label="Ce qui est collecté">
                            Ton prénom, ton numéro de téléphone et, si tu le donnes, ton email. Si tu actives « Me rappeler », l’adresse technique de notification de ton téléphone.
                        </Row>
                        <Row label="Pourquoi">
                            Réserver ton créneau, te prévenir en cas d’imprévu et t’envoyer le rappel si tu l’as demandé. C’est nécessaire pour traiter ta demande de rendez-vous (article 6.1.b du RGPD).
                        </Row>
                        <Row label="Qui y a accès">
                            Seulement le coiffeur, depuis son espace protégé par mot de passe. Les pages publiques du site n’affichent jamais les coordonnées des clients.
                        </Row>
                        <Row label="Où elles sont stockées">
                            Dans une base de données Prisma Postgres (Prisma Data, Inc.), le site étant hébergé par Vercel. Ces prestataires peuvent traiter les données hors de l’Union européenne, avec les garanties prévues par le RGPD (clauses contractuelles types de la Commission européenne).
                        </Row>
                        <Row label="Combien de temps">
                            Effacées immédiatement si tu annules, sinon automatiquement {RETENTION_DAYS} jours après ton rendez-vous. Les abonnements au rappel sont supprimés dès que le rendez-vous est passé.
                        </Row>
                    </dl>
                </Section>

                <Section title="Sur ton téléphone">
                    <p>Le site garde quelques informations <strong>dans ton navigateur</strong>, uniquement pour fonctionner. Elles ne servent pas à te suivre et ne demandent donc pas de consentement :</p>
                    <ul className="list-disc pl-5 space-y-1">
                        <li><strong>Tes tickets</strong> (codes de gestion de tes RDV), pour les retrouver dans « Mes RDV ». Oubliés un mois après le rendez-vous.</li>
                        <li><strong>L’animation d’accueil déjà vue</strong>, pour ne pas la rejouer pendant ta visite.</li>
                        <li><strong>Un cookie de session</strong>, uniquement pour le coiffeur connecté à son espace.</li>
                    </ul>
                </Section>

                <Section title="Tes droits">
                    <p>Tu peux accéder à tes données, les faire corriger ou effacer, et t’opposer à leur utilisation. Pour faire effacer tes coordonnées, {contact}</p>
                    <p>Si tu estimes que tes droits ne sont pas respectés, tu peux adresser une réclamation à la CNIL (<a href="https://www.cnil.fr/fr/plaintes" rel="noopener" className="underline underline-offset-4">cnil.fr</a>).</p>
                </Section>

                <p className="text-xs text-center opacity-70">Dernière mise à jour : {LEGAL_UPDATED}</p>
            </main>
        </div>
    );
}
