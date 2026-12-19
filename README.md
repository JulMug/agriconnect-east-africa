# AgriConnect East Africa — site web

Next.js 14 (App Router) · TypeScript · Tailwind CSS · bilingue EN/FR · thème clair/sombre · formulaires prêts pour Supabase.

## Démarrage dans VS Code
```bash
npm install
cp .env.example .env.local     # puis remplir (voir plus bas)
npm run dev                    # http://localhost:3000  -> redirige vers /en
```
Autres commandes : `npm run build`, `npm start`, `npm run typecheck`.

## Structure
```
src/app/[locale]/        pages : /, about, solutions, how-it-works, impact, join, contact
src/app/api/submit       enregistrement des formulaires (serveur uniquement)
src/app/sitemap.ts, robots.ts
src/i18n/en.ts, fr.ts    TOUS les textes. fr.ts doit avoir la même forme que en.ts (TypeScript vérifie)
src/components/          Header, Footer, Sections, Diagrams, LeadForm, ThemeToggle, Logo
src/app/globals.css      palette (variables CSS) clair + sombre, tirée du logo
public/logo.png          logo (fond transparent) ; logo-square.jpeg sert au partage social
supabase/schema.sql      table des inscriptions
```

## Modifier les textes ou les couleurs
- Texte : éditer `src/i18n/en.ts` et `src/i18n/fr.ts`.
- Couleurs : variables `--c-*` dans `src/app/globals.css` (`:root` = clair, `.dark` = sombre).
- Thème : bouton lune/soleil dans l'en-tête ; suit le réglage du système par défaut.

## Ajouter le swahili plus tard
1. Ajouter `"sw"` dans `src/i18n/config.ts`. 2. Créer `src/i18n/sw.ts` (`export const sw: Dict = {...}`) et l'ajouter dans `get-dictionary.ts`. 3. Remplacer le bouton de langue de `Header.tsx` par un petit menu (il n'affiche que l'autre langue tant qu'il y en a deux).

## Formulaires et base de données (Supabase)
1. Créer un projet sur supabase.com.
2. SQL Editor : exécuter `supabase/schema.sql`.
3. Project Settings > API : copier l'URL et la clé `service_role`.
4. Les mettre dans `.env.local` (jamais dans le code, jamais avec le préfixe `NEXT_PUBLIC_`).

Sans ces variables, `/api/submit` répond 503 et **rien n'est enregistré** ; le formulaire l'indique clairement à l'utilisateur.
Sécurité en place : validation Zod côté serveur, champ piège anti-robots, clé uniquement côté serveur, RLS activée sans politique publique.
À ajouter avant un fort trafic : limitation de débit (ex. Upstash Ratelimit) et notification e-mail (ex. Resend).

## Variables d'environnement
| Variable | Rôle |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | URL publique (sitemap, liens canoniques, partage social) |
| `SUPABASE_URL` | URL du projet Supabase (serveur) |
| `SUPABASE_SERVICE_ROLE_KEY` | clé service (serveur, secrète) |

## Déploiement (Vercel, le plus simple)
1. Pousser le dossier sur GitHub. 2. Vercel > New Project > importer le dépôt. 3. Ajouter les 3 variables. 4. Deploy. Puis relier votre domaine et mettre `NEXT_PUBLIC_SITE_URL` à jour.

## Encore à fournir / à faire
- Coordonnées officielles (e-mails, téléphone, réseaux sociaux) : actuellement `example.org` dans `en.ts`/`fr.ts` et `Footer.tsx`.
- Politique de confidentialité (le texte « à fournir » est dans `form.privacy`).
- Photos authentiques (agriculteurs, marchés, logistique) : aucune image fournie ; à ajouter dans `public/` puis dans Hero/sections avec `next/image`.
- Supabase (clés) ; notification e-mail ; relecture des traductions FR par un locuteur natif.
- Image de partage social 1200x630 (actuellement le logo carré).
- Carte réelle (le schéma des 5 pays n'est pas géographique).
- Contenu : aucun chiffre, partenaire ou témoignage n'est inventé ; le 20 000 est affiché comme objectif.
