# TECH 221 - Gestion Interne

Application backend Node.js / Express / Prisma pour la gestion des employés, projets et affectations.

## 🗂️ Architecture

```
tech221/
├─ package.json
├─ .env
├─ .gitignore
├─ prisma/
│  └─ schema.prisma          ← Modèles Prisma (Departement, Employe, Projet, Affectation)
└─ src/
   ├─ app.js                  ← Configuration Express (middlewares, routes)
   ├─ server.js               ← Point d'entrée + connexion DB
   ├─ config/
   │  ├─ env.js               ← Variables d'environnement
   │  └─ db.js                ← Instance PrismaClient
   ├─ routes/
   │  ├─ index.js             ← Agrégation de toutes les routes (/api/v1)
   │  ├─ departement.routes.js
   │  ├─ employe.routes.js
   │  ├─ projet.routes.js
   │  └─ affectation.routes.js
   ├─ controllers/            ← Gestion req/res, délèguent au service
   ├─ services/               ← Logique métier & règles de gestion
   ├─ repositories/           ← Accès base de données via Prisma
   ├─ validations/            ← Schémas Zod (validation des inputs)
   ├─ middlewares/
   │  ├─ validate.js          ← Middleware Zod générique
   │  ├─ errorHandler.js      ← Gestion centralisée des erreurs
   │  └─ notFound.js          ← Route 404
   └─ utils/
      ├─ response.js          ← Helpers de réponse JSON standardisée
      └─ httpError.js         ← Classe d'erreur HTTP personnalisée
```

## 🚀 Démarrage

```bash
# 1. Installer les dépendances
npm install

# 2. Configurer la base de données dans .env
DATABASE_URL="postgresql://user:password@localhost:5432/tech221_db"

# 3. Générer le client Prisma & migrer
npm run db:generate
npm run db:migrate

# 4. Lancer en dev
npm run dev
```

## 📡 Endpoints API

Base URL : `http://localhost:3000/api/v1`

### Départements
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/departements` | Lister (query: `?archive=true`) |
| GET | `/departements/:id` | Détail |
| POST | `/departements` | Créer |
| PUT | `/departements/:id` | Modifier |
| PATCH | `/departements/:id/archive` | Archiver |
| DELETE | `/departements/:id` | Supprimer (bloqué si employés liés) |

### Employés
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/employes` | Lister |
| GET | `/employes/:id` | Détail |
| POST | `/employes` | Créer |
| PUT | `/employes/:id` | Modifier |
| DELETE | `/employes/:id` | Supprimer (bloqué si affectations) |

### Projets
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/projets` | Lister |
| GET | `/projets/:id` | Détail |
| GET | `/projets/:id/affectations` | Affectations d'un projet |
| POST | `/projets` | Créer |
| PUT | `/projets/:id` | Modifier (statut, dates) |
| DELETE | `/projets/:id` | Supprimer (bloqué si affectations) |

### Affectations
| Méthode | Route | Description |
|---------|-------|-------------|
| GET | `/affectations` | Lister |
| GET | `/affectations/:id` | Détail |
| POST | `/affectations` | Créer (toutes les règles métier vérifiées) |
| PUT | `/affectations/:id` | Modifier rôle/date |
| DELETE | `/affectations/:id` | Supprimer |

## ✅ Règles métier implémentées

- Code département unique, min 2 caractères
- Email employé unique, téléphone validé (regex)
- Un employé doit appartenir à un département existant et non archivé
- Suppression département bloquée si employés liés
- dateFin projet >= dateDebut
- Projet TERMINÉ requiert une dateFin
- Affectation bloquée si projet TERMINÉ ou ANNULÉ
- Unicité (employeId, projetId) sur les affectations
- dateAffectation >= dateDebut du projet
