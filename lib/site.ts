// Réglages du site, regroupés ici pour être faciles à modifier.
// Ce fichier n'est pas réservé au navigateur : les pages serveur (titres d'onglet…) peuvent l'importer.

export const SHOP_NAME = 'Lagrobarber';

// Email affiché sur la page Confidentialité pour les demandes sur les données personnelles.
// Vide = pas d'email : le client exerce ses droits en annulant son RDV depuis « Mes RDV ».
// Si un jour tu crées une adresse dédiée, mets-la ici (ex. 'lagrobarber.contact@gmail.com').
export const CONTACT_EMAIL = '';

// Les coordonnées d'un client sont effacées automatiquement ce nombre de jours après son RDV
// (l'espace coiffeur n'affiche que les RDV à venir : au-delà, elles ne servent plus à rien).
export const RETENTION_DAYS = 30;

// Un même numéro de téléphone ne peut pas bloquer plus de créneaux à venir que ça (anti-abus)
export const MAX_UPCOMING_PER_PHONE = 3;

// Date de la dernière mise à jour de la page Confidentialité
export const LEGAL_UPDATED = '28 novembre 2026';
