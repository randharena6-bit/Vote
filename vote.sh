Voici un cahier des charges professionnel pour votre projet.

Cahier des Charges
Projet : QR King & Queen Vote
1. Présentation du projet

Nom du projet :
QR King & Queen Vote

Description :
Application mobile permettant d'élire le Roi et la Reine d'un événement (fête universitaire, gala, festival, soirée, concours, etc.) grâce à un système de vote sécurisé par QR Code.

Les participants peuvent :

S'inscrire avec leur photo.
Générer un QR Code personnel.
Recevoir des votes via leur QR Code.
Suivre leur classement en temps réel.

Les visiteurs peuvent :

Scanner le QR Code d'un candidat.
Prendre une photo ou sélectionner une photo.
Envoyer leur vote.
Consulter le classement général.
2. Objectifs
Digitaliser l'élection.
Éviter les fraudes.
Compter automatiquement les votes.
Afficher les résultats en temps réel.
Moderniser les événements scolaires et festifs.
3. Utilisateurs
Administrateur
Créer un événement
Valider les candidats
Gérer les votes
Consulter les statistiques
Déclarer les gagnants
Candidats
Créer un profil
Ajouter photo
Générer QR Code
Consulter leurs votes
Votants
Scanner un QR Code
Prendre une photo ou l'importer
Voter
Consulter le classement
4. Fonctionnalités
Module Authentification
Inscription
Connexion
Réinitialisation du mot de passe
Connexion Google/Facebook (optionnel)
Module Événement

Création :

Nom de l'événement
Date
Lieu
Logo
Description

Exemple :

"Miss & Mister Université 2026"

Module Candidats

Informations :

Nom
Prénom
Sexe
Âge
Filière
Description
Photo principale

Chaque candidat reçoit :

Identifiant unique
QR Code unique
Module QR Code

Pour chaque candidat :

QR Code contenant :

{
  "candidateId": "12345",
  "eventId": "2026"
}

Fonctions :

Génération automatique
Téléchargement PNG
Impression
Module Vote
Méthode 1

Scanner QR Code

↓

Ouverture du profil

↓

Vote

↓

Confirmation

Méthode 2

Scanner QR Code

↓

Prendre une photo

↓

Envoyer la photo

↓

Vote enregistré

Cette photo sert de preuve du vote.

Module Caméra

Fonctionnalités :

Prendre photo
Importer depuis galerie
Compression automatique
Vérification de qualité

Formats :

JPG
PNG
Module Anti-Fraude
Niveau 1

Un appareil = un vote

Niveau 2

Détection :

Adresse IP
Device ID
Niveau 3

Reconnaissance faciale IA (option future)

Empêcher :

Plusieurs votes avec la même personne
Module Classement

Affichage :

Roi
1.Nom + photo
2.Nom + photo
3.Nom + photo
Reine
1.Nom + photo
2.Nom + photo
3.Nom + photo

Mise à jour en temps réel.

Module Tableau de bord Administrateur

Statistiques :

Nombre de candidats
Nombre de votes
Nombre de QR Codes scannés
Photos reçues
Graphiques
Module Notifications

Push Notification :

Nouveau vote reçu
Nouveau candidat
Fin de l'élection
Annonce des résultats
5. Technologies
Mobile
React Expo

Backend
Node.js
NestJS

Base de données
PostgreSQL

Stockage photos
Cloudinary

ou

AWS S3
QR Code

Bibliothèque :

qr_flutter
react-native-qrcode-svg
6. Architecture
Mobile App
     |
API REST
     |
Backend NestJS
     |
PostgreSQL
     |
Stockage Cloud
7. Écrans
Splash Screen

Logo événement

Connexion

Login / Register

Accueil
Événements
Classement
Profil candidat
Photo
Informations
QR Code
Scanner QR

Caméra

Vote
Bouton voter
Ajouter photo
Classement

Top Roi
Top Reine

Dashboard Admin

Statistiques complètes

8. Sécurité
JWT Authentication
HTTPS
Chiffrement des données
Limitation du spam
Sauvegarde automatique