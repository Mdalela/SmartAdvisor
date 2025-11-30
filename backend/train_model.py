import pandas as pd
from surprise import Dataset, Reader, SVD
from surprise.model_selection import train_test_split
import joblib
import os

# ------------------ Chemins des fichiers ------------------
DATA_DIR = "data"
ETUDIANT_CSV = os.path.join(DATA_DIR, "etudiants.csv")
MODULES_CSV = os.path.join(DATA_DIR, "modules.csv")
RATINGS_CSV = os.path.join(DATA_DIR, "ratings.csv")
MODEL_FILE = os.path.join(DATA_DIR, "model.pkl")

# ------------------ Charger datasets ------------------
ETUDIANT_df = pd.read_csv(ETUDIANT_CSV)
modules_df = pd.read_csv(MODULES_CSV)
ratings_df = pd.read_csv(RATINGS_CSV)

# Vérifier colonnes
if "etudiant_id" in ratings_df.columns:
    ratings_df = ratings_df.rename(columns={"etudiant_id": "etudiant_id"})

# Convertir types pour éviter les erreurs
ratings_df["etudiant_id"] = ratings_df["etudiant_id"].astype(int)
ratings_df["module_id"] = ratings_df["module_id"].astype(int)
ratings_df["rating"] = ratings_df["rating"].astype(float)

# ------------------ Préparer Surprise Dataset ------------------
reader = Reader(rating_scale=(1, 10))
data = Dataset.load_from_df(ratings_df[["etudiant_id", "module_id", "rating"]], reader)

# Split train/test
trainset, testset = train_test_split(data, test_size=0.2)

# ------------------ Entraîner modèle SVD ------------------
model = SVD()
print("Entraînement du modèle SVD...")
model.fit(trainset)
print("Modèle entraîné avec succès !")

# ------------------ Sauvegarde ------------------
joblib.dump(model, MODEL_FILE)
print(f"Fichier {MODEL_FILE} créé avec succès.")
