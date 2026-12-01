```bash
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Configuration de l'envoi des formulaires

Les demandes de contact, de devis et de rendez-vous sont envoyées depuis le serveur avec Resend. Aucun nom de domaine personnalisé n'est nécessaire pour démarrer.

1. Créez une clé API dans [Resend](https://resend.com/api-keys).
2. Copiez `.env.example` vers `.env` en local, renseignez `RESEND_API_KEY`, puis redémarrez `npm run dev`.
3. Configurez les mêmes variables dans **Vercel → Project → Settings → Environment Variables** :
   - `RESEND_API_KEY` : la clé API Resend, conservée côté serveur.
   - `RESEND_TO_EMAIL` : l'adresse qui reçoit les demandes (par défaut `secretariat.henaultescalier@gmail.com`).
   - `RESEND_FROM_EMAIL` : facultatif. Sans domaine vérifié, laissez la valeur par défaut `Hénault Escalier <onboarding@resend.dev>`.
4. Redéployez le projet après avoir ajouté ou modifié les variables.

Avec l'expéditeur de test Resend, les envois sont limités à l'adresse e-mail vérifiée du propriétaire du compte Resend. Pour recevoir les notifications sur une autre adresse ou envoyer depuis une adresse Hénault, vérifiez un domaine dans Resend puis configurez cette adresse dans `RESEND_FROM_EMAIL` et `RESEND_TO_EMAIL`.

Les formulaires concernés sont le contact, la demande de devis par zone et le formulaire de devis/rendez-vous de la page d'accueil. Les réponses aux notifications peuvent être envoyées directement au demandeur via la fonction « Répondre » de votre messagerie.
