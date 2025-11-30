import os
import pandas as pd
import joblib
from surprise import SVD, Dataset, Reader

class Recommender:
    def __init__(self, model_path=None, etudiant_path=None, modules_path=None, ratings_path=None):

        # Chemin : /backend/data/
        base_path = os.path.join(os.path.dirname(__file__), "data")

        self.model_path = model_path or os.path.join(base_path, "model.pkl")
        self.etudiant_path = etudiant_path or os.path.join(base_path, "etudiants.csv")
        self.modules_path = modules_path or os.path.join(base_path, "modules.csv")
        self.ratings_path = ratings_path or os.path.join(base_path, "ratings.csv")
        self.faq_path = os.path.join(base_path, "faq.csv")  # si faq.csv existe

        # --- Vérification des fichiers ---
        for path in [self.etudiant_path, self.modules_path, self.ratings_path]:
            if not os.path.exists(path):
                raise FileNotFoundError(f"Fichier introuvable : {path}")

        if not os.path.exists(self.model_path):
            raise FileNotFoundError(f"Modèle manquant : {self.model_path}")

        # Charger datasets
        self.students_df = pd.read_csv(self.etudiant_path)
        self.modules_df = pd.read_csv(self.modules_path)
        self.ratings_df = pd.read_csv(self.ratings_path)

        # Renommage Surprise
        if "etudiant_id" in self.ratings_df.columns:
            self.ratings_df = self.ratings_df.rename(columns={"etudiant_id": "student_id"})

        # Charger modèle
        self.model = joblib.load(self.model_path)

    # ---------------------------------------------------------------------

    def get_students(self):
        return self.students_df.to_dict(orient="records")

    def get_modules(self):
        return self.modules_df.to_dict(orient="records")

    # ---------------------------------------------------------------------

    def recommend(self, student_id, top_n=5):
        """
        Retourne les top_n modules recommandés pour un étudiant
        """
        module_ids = self.modules_df["module_id"].tolist()
        predictions = []

        for m_id in module_ids:
            try:
                pred = self.model.predict(student_id, m_id)
                predictions.append({
                    "module_id": m_id,
                    "predicted_rating": round(pred.est, 2)
                })
            except:
                predictions.append({
                    "module_id": m_id,
                    "predicted_rating": 0.00
                })

        predictions_sorted = sorted(predictions, key=lambda x: x["predicted_rating"], reverse=True)

        # fusion module avec predicted_rating
        final_list = []
        for pred in predictions_sorted[:top_n]:
            module_info = self.modules_df[self.modules_df["module_id"] == pred["module_id"]]

            if not module_info.empty:
                info = module_info.to_dict(orient="records")[0]
                info["predicted_rating"] = pred["predicted_rating"]
                final_list.append(info)

        return final_list

    # ---------------------------------------------------------------------

    def get_student_history(self, student_id):
        """
        Retourne les modules déjà notés + rating
        """
        student_history = self.ratings_df[self.ratings_df["student_id"] == student_id]
        result = []

        for _, row in student_history.iterrows():
            module = self.modules_df[self.modules_df["module_id"] == row["module_id"]]
            if not module.empty:
                info = module.to_dict(orient="records")[0]
                info["rating"] = row["rating"]
                result.append(info)

        return result
