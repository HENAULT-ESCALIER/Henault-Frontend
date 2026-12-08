```bash
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Configuration de l'envoi des formulaires

Les demandes de contact, de devis et de rendez-vous sont envoyées depuis le navigateur via le service [EmailJS](https://www.emailjs.com/). Aucun serveur d'e-mail n'est nécessaire pour démarrer.

1. Créez un compte EmailJS, un service e-mail et un modèle de message.
2. Copiez `.env.example` vers `.env` en local, puis renseignez :
   - `VITE_EMAILJS_SERVICE_ID` : l'identifiant du service e-mail ;
   - `VITE_EMAILJS_TEMPLATE_ID` : l'identifiant du modèle de message ;
   - `VITE_EMAILJS_PUBLIC_KEY` : la clé publique EmailJS.
3. Dans le modèle EmailJS, définissez le destinataire sur `secretariat.henaultescalier@gmail.com` et mappez le sujet, l'adresse de réponse et le corps du message sur `{{subject}}`, `{{reply_to}}` et `{{message}}`.
4. Configurez les mêmes variables dans l’environnement d’hébergement (Vercel pour la préproduction, OVHcloud pour la production), puis redéployez le projet.

Les formulaires concernés sont le contact, la demande de devis par zone et le formulaire de devis/rendez-vous de la page d'accueil.

## Déploiement

- **Préproduction : Vercel.** Le preset Nitro `vercel` est utilisé par défaut ; aucun réglage supplémentaire n’est nécessaire.
- **Production : OVHcloud.** Sur un serveur Node.js (VPS ou instance), construire avec `NITRO_PRESET=node-server npm run build`, puis démarrer l’application avec `node .output/server/index.mjs`. Renseignez les variables `VITE_EMAILJS_*` dans l’environnement OVH avant le build.

Le domaine `escalier-henault.fr` doit pointer vers l’hébergement OVHcloud en production ; l’URL Vercel reste réservée à la préproduction.
