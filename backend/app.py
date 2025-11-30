from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import joblib
import os
import numpy as np
from sklearn.decomposition import NMF

app = Flask(__name__)
CORS(app)

# ------------------ Chemins des fichiers ------------------
DATA_DIR = "data"
ETUDIANTS_CSV = os.path.join(DATA_DIR, "etudiants.csv")
MODULES_CSV = os.path.join(DATA_DIR, "modules.csv")
RATINGS_CSV = os.path.join(DATA_DIR, "ratings.csv")
MODEL_FILE = os.path.join(DATA_DIR, "model.pkl")

# ------------------ Charger les datasets ------------------
def load_data():
    try:
        # Charger etudiants
        ETUDIANTS_df = pd.read_csv(ETUDIANTS_CSV)
        print(f"Colonnes etudiants: {ETUDIANTS_df.columns.tolist()}")
        
        # Charger modules
        modules_df = pd.read_csv(MODULES_CSV)
        print(f"Colonnes modules: {modules_df.columns.tolist()}")
        
        # Charger ratings
        ratings_df = pd.read_csv(RATINGS_CSV)
        print(f"Colonnes ratings: {ratings_df.columns.tolist()}")
        
        # Renommer les colonnes
        if 'student_id' in ratings_df.columns:
            ratings_df = ratings_df.rename(columns={'student_id': 'etudiant_id'})
        if 'course_id' in ratings_df.columns:
            ratings_df = ratings_df.rename(columns={'course_id': 'module_id'})
        if 'title' in modules_df.columns:
            modules_df = modules_df.rename(columns={'title': 'nom'})
        
        # Sécuriser les types
        ETUDIANTS_df["etudiant_id"] = ETUDIANTS_df["etudiant_id"].astype(int)
        modules_df["module_id"] = modules_df["module_id"].astype(int)
        ratings_df["etudiant_id"] = ratings_df["etudiant_id"].astype(int)
        ratings_df["module_id"] = ratings_df["module_id"].astype(int)
        ratings_df["rating"] = ratings_df["rating"].astype(float)
        
        print("✅ Données chargées avec succès")
        return ETUDIANTS_df, modules_df, ratings_df
        
    except Exception as e:
        print(f"❌ Erreur chargement données: {e}")
        return None, None, None

# Charger les données
ETUDIANTS_df, modules_df, ratings_df = load_data()
if ETUDIANTS_df is None:
    print("❌ Impossible de charger les données. Arrêt du serveur.")
    exit(1)

# ------------------ Modèle de recommandation ------------------
def create_user_item_matrix():
    try:
        user_item = ratings_df.pivot_table(
            index='etudiant_id', 
            columns='module_id', 
            values='rating', 
            fill_value=0
        )
        return user_item
    except Exception as e:
        print(f"❌ Erreur création matrice: {e}")
        return None

try:
    if os.path.exists(MODEL_FILE):
        model_data = joblib.load(MODEL_FILE)
        print("✅ Modèle chargé depuis le cache")
    else:
        print("🔄 Entraînement du modèle NMF...")
        user_item_matrix = create_user_item_matrix()
        
        if user_item_matrix is None or user_item_matrix.empty:
            raise Exception("Matrice utilisateur-item vide")
        
        n_components = min(5, len(user_item_matrix.columns), len(user_item_matrix.index))
        model = NMF(n_components=n_components, init='random', random_state=42, max_iter=500)
        W = model.fit_transform(user_item_matrix)
        H = model.components_
        
        model_data = {
            'model': model,
            'user_matrix': W,
            'item_matrix': H,
            'user_ids': user_item_matrix.index.tolist(),
            'item_ids': user_item_matrix.columns.tolist()
        }
        joblib.dump(model_data, MODEL_FILE)
        print("✅ Modèle NMF entraîné et sauvegardé !")
        
except Exception as e:
    print(f"❌ Erreur modèle: {e}")
    exit(1)

# ==================== ROUTES POUR VOTRE FRONTEND ====================

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "message": "Backend SmartAdvisor running!", 
        "status": "OK",
        "stats": {
            "etudiants": len(ETUDIANTS_df),
            "modules": len(modules_df),
            "ratings": len(ratings_df)
        }
    })

# ------------------ AUTHENTIFICATION (comme dans votre frontend) ------------------
@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.json
        email = data.get("email")
        password = data.get("password")

        student = ETUDIANTS_df[(ETUDIANTS_df["email"] == email) & (ETUDIANTS_df["password"] == password)]
        if not student.empty:
            student = student.iloc[0]
            return jsonify({
                "success": True,
                "etudiant_id": int(student["etudiant_id"]),
                "prenom": student["prenom"],
                "nom": student["nom"],
                "email": student["email"]
            })
        return jsonify({"success": False, "message": "Email ou mot de passe incorrect"}), 401
    except Exception as e:
        return jsonify({"success": False, "message": "Erreur serveur"}), 500

@app.route("/register", methods=["POST"])
def register():
    try:
        data = request.json
        firstName = data.get("firstName")
        lastName = data.get("lastName")
        email = data.get("email")
        password = data.get("password")

        if email in ETUDIANTS_df["email"].values:
            return jsonify({"success": False, "message": "Email déjà utilisé"}), 400

        new_id = ETUDIANTS_df["etudiant_id"].max() + 1 if not ETUDIANTS_df.empty else 1
        new_student = {
            "etudiant_id": new_id,
            "prenom": firstName,
            "nom": lastName,
            "email": email,
            "password": password
        }

        ETUDIANTS_df.loc[len(ETUDIANTS_df)] = new_student
        ETUDIANTS_df.to_csv(ETUDIANTS_CSV, index=False)

        return jsonify({
            "success": True,
            "etudiant_id": int(new_id),
            "prenom": firstName,
            "nom": lastName,
            "email": email
        })
    except Exception as e:
        return jsonify({"success": False, "message": "Erreur serveur"}), 500

# ------------------ PROFIL ÉTUDIANT ------------------
@app.route("/students/<int:etudiant_id>", methods=["GET"])
def student_profile(etudiant_id):
    try:
        student = ETUDIANTS_df[ETUDIANTS_df["etudiant_id"] == etudiant_id]
        if not student.empty:
            student_data = student.iloc[0].to_dict()
            if "password" in student_data:
                del student_data["password"]
            return jsonify(student_data)
        return jsonify({"error": "Étudiant introuvable"}), 404
    except Exception as e:
        return jsonify({"error": "Erreur serveur"}), 500

# ------------------ RECOMMANDATIONS ------------------
@app.route("/recommendations/<int:etudiant_id>", methods=["GET"])
def recommendations(etudiant_id):
    try:
        if etudiant_id not in ETUDIANTS_df["etudiant_id"].values:
            return jsonify({"error": "Étudiant introuvable"}), 404

        model_data = joblib.load(MODEL_FILE)
        user_ids = model_data['user_ids']
        item_ids = model_data['item_ids']
        
        if etudiant_id in user_ids:
            user_idx = user_ids.index(etudiant_id)
            user_predictions = np.dot(model_data['user_matrix'][user_idx], model_data['item_matrix'])
        else:
            user_predictions = np.mean(model_data['item_matrix'], axis=0)
        
        predictions_list = []
        for i, module_id in enumerate(item_ids):
            predictions_list.append({
                "module_id": module_id,
                "predicted_rating": round(float(user_predictions[i]), 2)
            })
        
        top_modules = sorted(predictions_list, key=lambda x: x["predicted_rating"], reverse=True)[:6]

        response = []
        for item in top_modules:
            module_info = modules_df[modules_df["module_id"] == item["module_id"]].to_dict(orient="records")[0]
            module_info["predicted_rating"] = item["predicted_rating"]
            response.append(module_info)

        return jsonify(response)
    except Exception as e:
        return jsonify({"error": "Erreur génération recommandations"}), 500

# ------------------ HISTORIQUE ------------------
@app.route("/history/<int:etudiant_id>", methods=["GET"])
def history(etudiant_id):
    try:
        student_history = ratings_df[ratings_df["etudiant_id"] == etudiant_id]
        history_list = []
        for _, row in student_history.iterrows():
            module_info = modules_df[modules_df["module_id"] == row["module_id"]].to_dict(orient="records")[0]
            module_info["rating"] = row["rating"]
            history_list.append(module_info)
        return jsonify(history_list)
    except Exception as e:
        return jsonify({"error": "Erreur serveur"}), 500

# ------------------ MODULES ------------------
@app.route("/module/<int:module_id>", methods=["GET"])
def module_details(module_id):
    try:
        module = modules_df[modules_df["module_id"] == module_id]
        if not module.empty:
            return jsonify(module.to_dict(orient="records")[0])
        return jsonify({"error": "Module non trouvé"}), 404
    except Exception as e:
        return jsonify({"error": "Erreur serveur"}), 500

# ------------------ SPÉCIALISATIONS (comme dans votre frontend) ------------------
@app.route("/specialization/<int:id>", methods=["GET"])
def specialization_details(id):
    try:
        specializations = {
            1: {"id": 1, "name": "AI & Machine Learning", "description": "Master Machine Learning and Deep Learning concepts through hands-on projects. This specialization covers neural networks, computer vision, natural language processing, and reinforcement learning.", "duration": "6 months", "level": "Advanced"},
            2: {"id": 2, "name": "Cybersecurity", "description": "Specialize in network security and ethical hacking", "duration": "6 months", "level": "Intermediate"},
            3: {"id": 3, "name": "Mobile Development", "description": "Focus on iOS and Android app development", "duration": "4 months", "level": "Intermediate"}
        }
        if id in specializations:
            return jsonify(specializations[id])
        return jsonify({"error": "Spécialisation non trouvée"}), 404
    except Exception as e:
        return jsonify({"error": "Erreur serveur"}), 500

# ------------------ STAGES (comme dans votre frontend) ------------------
@app.route("/internship/<int:id>", methods=["GET"])
def internship_details(id):
    try:
        internships = {
            1: {"id": 1, "title": "Software Engineering Intern", "company": "Google", "location": "Mountain View, CA", "type": "Full-time", "season": "Summer 2024", "description": "Join Google's engineering team and work on cutting-edge technology that impacts billions of users worldwide."},
            2: {"id": 2, "title": "Frontend Developer Intern", "company": "Meta", "location": "Remote", "type": "Full-time", "season": "Summer 2024", "description": "Work on Meta's frontend infrastructure and help build responsive, accessible user interfaces for billions of users."},
            3: {"id": 3, "title": "Data Science Intern", "company": "Amazon", "location": "Seattle, WA", "type": "Full-time", "season": "Summer 2024", "description": "Join Amazon's data science team to work on machine learning projects that drive business decisions."},
            4: {"id": 4, "title": "Software Dev Intern at TechCorp", "company": "TechCorp", "location": "Remote", "type": "Summer Internship", "season": "Summer 2024", "description": "Join our dynamic team as a Software Engineering Intern and work on real-world projects that impact thousands of users."}
        }
        if id in internships:
            return jsonify(internships[id])
        return jsonify({"error": "Stage non trouvé"}), 404
    except Exception as e:
        return jsonify({"error": "Erreur serveur"}), 500

# ------------------ FAQ ------------------
@app.route("/faq", methods=["GET"])
def get_faq():
    try:
        default_faq = [
            {"id": 1, "question": "Comment fonctionne le système de recommandation?", "reponse": "Notre système utilise l'apprentissage automatique pour recommander des modules basés sur vos intérêts et performances.", "category": "Général"},
            {"id": 2, "question": "Puis-je modifier mes spécialisations?", "reponse": "Oui, vous pouvez modifier vos spécialisations dans votre profil jusqu'à la fin du premier semestre.", "category": "Spécialisations"},
            {"id": 3, "question": "Comment postuler aux stages?", "reponse": "Les candidatures se font via la plateforme en sélectionnant le stage et en uploadant votre CV.", "category": "Stages"}
        ]
        return jsonify(default_faq)
    except Exception as e:
        return jsonify({"error": "Erreur serveur"}), 500

# ------------------ Lancer Flask ------------------
if __name__ == "__main__":
    print("🚀 Démarrage du backend SmartAdvisor...")
    print("📍 URL d'accès:")
    print("   - Local: http://localhost:5000")
    print("   - Réseau: http://192.168.1.12:5000")
    print("   - Android: http://10.0.2.2:5000")
    app.run(host="0.0.0.0", port=5000, debug=True)