import pandas as pd

# -------------------------
# Nettoyage du dataset des étudiants
# -------------------------
def clean_etudiants(df):
    """
    Nettoie le dataset des étudiants :
    - Supprime les doublons sur etudiant_id
    - Remplit les valeurs manquantes pour âge
    - Nettoie prénom, nom
    - Convertit les types
    """
    df = df.drop_duplicates(subset="etudiant_id")

    # Nettoyer prénom et nom
    if "prenom" in df.columns:
        df["prenom"] = df["prenom"].astype(str).str.strip()

    if "nom" in df.columns:
        df["nom"] = df["nom"].astype(str).str.strip()

    # Age
    if "age" in df.columns:
        df["age"] = pd.to_numeric(df["age"], errors="coerce")
        df["age"] = df["age"].fillna(df["age"].median()).astype(int)

    # email / password -> éviter NaN
    if "email" in df.columns:
        df["email"] = df["email"].astype(str).str.strip()

    if "password" in df.columns:
        df["password"] = df["password"].astype(str).str.strip()

    return df


# -------------------------
# Nettoyage du dataset des modules
# -------------------------
def clean_modules(df):
    """
    Nettoie le dataset des modules :
    - Supprime les doublons sur module_id
    - Nettoie title et type
    """
    df = df.drop_duplicates(subset="module_id")

    if "title" in df.columns:
        df["title"] = df["title"].astype(str).fillna("Unknown").str.strip()

    if "type" in df.columns:
        df["type"] = df["type"].astype(str).fillna("course").str.strip()

    return df


# -------------------------
# Nettoyage dataset ratings
# -------------------------
def clean_ratings(df):
    """
    Nettoie le dataset des ratings :
    - Supprime doublons (etudiant_id + module_id)
    - Garde ratings entre 1 et 10
    - Convertit types
    """
    df = df.drop_duplicates(subset=["etudiant_id", "module_id"])

    if "rating" in df.columns:
        df["rating"] = pd.to_numeric(df["rating"], errors="coerce")
        df = df[df["rating"].between(1, 10)]

    return df


# -------------------------
# Fonction principale
# -------------------------
def preprocess_all(etudiants_path, modules_path, ratings_path):
    """
    Charge et nettoie tous les datasets depuis les chemins donnés.
    Retourne : etudiants_df, modules_df, ratings_df
    """
    etudiants_df = pd.read_csv(etudiants_path)
    modules_df = pd.read_csv(modules_path)
    ratings_df = pd.read_csv(ratings_path)

    etudiants_df = clean_etudiants(etudiants_df)
    modules_df = clean_modules(modules_df)
    ratings_df = clean_ratings(ratings_df)


    # -------------------------
# Nettoyage du dataset FAQ
# -------------------------
def clean_faq(df):
    """
    Nettoie le dataset FAQ :
    - Supprime les doublons sur 'question'
    - Nettoie les colonnes texte
    """
    df = df.drop_duplicates(subset="question")
    
    for col in ["question", "category", "answer"]:
        if col in df.columns:
            df[col] = df[col].astype(str).str.strip()
            df[col] = df[col].replace("nan", "")
    return df

# -------------------------
# Fonction principale FAQ
# -------------------------
def preprocess_faq(faq_path):
    """
    Charge et nettoie le dataset FAQ depuis le chemin donné.
    Retourne : faq_df
    """
    faq_df = pd.read_csv(faq_path)
    faq_df = clean_faq(faq_df)



    return etudiants_df, modules_df, ratings_df ,faq_df
