import mongoose from "mongoose";
import dotenv from "dotenv";
import Illness from "../models/Illness.js";
import connectDB from "../config/db.js";

dotenv.config();
connectDB();

const illnesses = [
  { name: "Essential (primary) hypertension", code: "I10", category: "Circulatory System" },
  { name: "Type 2 diabetes mellitus without complications", code: "E11.9", category: "Endocrine" },
  { name: "Hyperlipidemia, unspecified", code: "E78.5", category: "Endocrine" },
  { name: "Gastro-esophageal reflux disease without esophagitis", code: "K21.9", category: "Digestive" },
  { name: "Hypothyroidism, unspecified", code: "E03.9", category: "Endocrine" },
  { name: "Asthma, unspecified", code: "J45.909", category: "Respiratory" },
  { name: "Depressive episode, unspecified", code: "F32.9", category: "Mental Health" },
  { name: "Generalized anxiety disorder", code: "F41.1", category: "Mental Health" },
  { name: "Acute upper respiratory infection, unspecified", code: "J06.9", category: "Respiratory" },
  { name: "Low back pain", code: "M54.5", category: "Musculoskeletal" },
  { name: "Urinary tract infection, site not specified", code: "N39.0", category: "Genitourinary" },
  { name: "Iron deficiency anemia, unspecified", code: "D50.9", category: "Blood" },
  { name: "Vitamin D deficiency, unspecified", code: "E55.9", category: "Nutritional" },
  { name: "Migraine, unspecified, not intractable, without status migrainosus", code: "G43.909", category: "Nervous System" },
  { name: "Obesity, unspecified", code: "E66.9", category: "Nutritional" },
  { name: "Sleep apnea, unspecified", code: "G47.30", category: "Nervous System" },
  { name: "Allergic rhinitis, unspecified", code: "J30.9", category: "Respiratory" },
  { name: "Chronic obstructive pulmonary disease, unspecified", code: "J44.9", category: "Respiratory" },
  { name: "Chronic kidney disease, stage 3 (moderate)", code: "N18.3", category: "Genitourinary" },
  { name: "Osteoarthritis, unspecified", code: "M19.90", category: "Musculoskeletal" },
  { name: "Benign prostatic hyperplasia without lower urinary tract symptoms", code: "N40.0", category: "Genitourinary" },
  { name: "Contact dermatitis, unspecified", code: "L25.9", category: "Skin" },
  { name: "Tinea pedis", code: "B35.3", category: "Infectious" },
  { name: "Candidiasis of vulva and vagina", code: "B37.3", category: "Infectious" },
  { name: "Varicose veins of lower extremities without ulcer or inflammation", code: "I83.90", category: "Circulatory System" },
  { name: "Hemorrhoids, unspecified", code: "K64.9", category: "Digestive" },
  { name: "Constipation, unspecified", code: "K59.00", category: "Digestive" },
  { name: "Irritable bowel syndrome without diarrhea", code: "K58.9", category: "Digestive" },
  { name: "Gout, unspecified", code: "M10.9", category: "Musculoskeletal" },
  { name: "Fibromyalgia", code: "M79.7", category: "Musculoskeletal" },
  { name: "Atherosclerotic heart disease of native coronary artery", code: "I25.10", category: "Circulatory System" },
  { name: "Atrial fibrillation, unspecified", code: "I48.91", category: "Circulatory System" },
  { name: "Heart failure, unspecified", code: "I50.9", category: "Circulatory System" },
  { name: "Pneumonia, unspecified organism", code: "J18.9", category: "Respiratory" },
  { name: "Acute bronchitis, unspecified", code: "J20.9", category: "Respiratory" },
  { name: "Sinusitis, acute, unspecified", code: "J01.90", category: "Respiratory" },
  { name: "Strep throat", code: "J02.0", category: "Respiratory" },
  { name: "Influenza due to unidentified influenza virus", code: "J11.1", category: "Respiratory" },
  { name: "Cellulitis of unspecified part of limb", code: "L03.119", category: "Skin" },
  { name: "Psoriasis, unspecified", code: "L40.9", category: "Skin" },
  { name: "Acne vulgaris", code: "L70.0", category: "Skin" },
  { name: "Dandruff / Seborrheic dermatitis", code: "L21.9", category: "Skin" },
  { name: "Otitis externa, unspecified", code: "H60.339", category: "Ear" },
  { name: "Otitis media, acute, unspecified", code: "H66.90", category: "Ear" },
  { name: "Conjunctivitis, acute, unspecified", code: "H10.9", category: "Eye" },
  { name: "Dry eye syndrome, unspecified", code: "H04.129", category: "Eye" },
  { name: "Cataract, unspecified", code: "H26.9", category: "Eye" },
  { name: "Glaucoma, unspecified", code: "H40.9", category: "Eye" },
  { name: "Anemia, unspecified", code: "D64.9", category: "Blood" },
  { name: "Thrombocytopenia, unspecified", code: "D69.6", category: "Blood" },
  { name: "Lymphadenopathy, unspecified", code: "R59.9", category: "Blood" },
  { name: "Bipolar disorder, unspecified", code: "F31.9", category: "Mental Health" },
  { name: "Post-traumatic stress disorder", code: "F43.10", category: "Mental Health" },
  { name: "Attention-deficit hyperactivity disorder, unspecified type", code: "F90.9", category: "Mental Health" },
  { name: "Alcohol dependence, uncomplicated", code: "F10.20", category: "Mental Health" },
  { name: "Tobacco use", code: "Z72.0", category: "Lifestyle" },
  { name: "Epilepsy, unspecified, not intractable", code: "G40.909", category: "Nervous System" },
  { name: "Multiple sclerosis", code: "G35", category: "Nervous System" },
  { name: "Parkinson's disease", code: "G20", category: "Nervous System" },
  { name: "Alzheimer's disease, unspecified", code: "G30.9", category: "Nervous System" },
  { name: "Vertigo, unspecified", code: "R42", category: "Nervous System" },
  { name: "Syncope and collapse", code: "R55", category: "Nervous System" },
  { name: "Chest pain, unspecified", code: "R07.9", category: "Symptoms" },
  { name: "Abdominal pain, unspecified site", code: "R10.9", category: "Symptoms" },
  { name: "Nausea and vomiting", code: "R11.2", category: "Symptoms" },
  { name: "Diarrhea, unspecified", code: "R19.7", category: "Symptoms" },
  { name: "Dysuria", code: "R30.0", category: "Symptoms" },
  { name: "Hematuria, unspecified", code: "R31.9", category: "Symptoms" },
  { name: "Shortness of breath", code: "R06.02", category: "Symptoms" },
  { name: "Cough", code: "R05", category: "Symptoms" },
  { name: "Fever, unspecified", code: "R50.9", category: "Symptoms" },
  { name: "Headache", code: "R51", category: "Symptoms" },
  { name: "Malaise and fatigue", code: "R53.81", category: "Symptoms" },
  { name: "Edema, unspecified", code: "R60.9", category: "Symptoms" },
  { name: "Hyperthyroidism, unspecified", code: "E05.90", category: "Endocrine" },
  { name: "Cushing's syndrome, unspecified", code: "E24.9", category: "Endocrine" },
  { name: "Polycystic ovarian syndrome", code: "E28.2", category: "Endocrine" },
  { name: "Erectile dysfunction, unspecified", code: "N52.9", category: "Genitourinary" },
  { name: "Endometriosis, unspecified", code: "N80.9", category: "Genitourinary" },
  { name: "Menopausal state", code: "N95.1", category: "Genitourinary" },
  { name: "Pregnancy, unspecified trimester", code: "Z34.90", category: "Obstetrics" },
  { name: "Rheumatoid arthritis, unspecified", code: "M06.9", category: "Musculoskeletal" },
  { name: "Systemic lupus erythematosus, unspecified", code: "M32.9", category: "Musculoskeletal" },
  { name: "Sciatica, unspecified side", code: "M54.30", category: "Musculoskeletal" },
  { name: "Scoliosis, unspecified", code: "M41.9", category: "Musculoskeletal" },
  { name: "Gallstones (Cholelithiasis)", code: "K80.20", category: "Digestive" },
  { name: "Fatty liver, unspecified", code: "K76.0", category: "Digestive" },
  { name: "Pancreatitis, acute", code: "K85.90", category: "Digestive" },
  { name: "Hernia, inguinal, without obstruction", code: "K40.90", category: "Digestive" },
  { name: "Psoriatic arthritis", code: "L40.50", category: "Musculoskeletal" },
  { name: "Alopecia areata", code: "L63.9", category: "Skin" },
  { name: "Urticaria (Hives), unspecified", code: "L50.9", category: "Skin" },
  { name: "Vitiligo", code: "L80", category: "Skin" },
  { name: "Tinnitus, unspecified ear", code: "H93.19", category: "Ear" },
  { name: "Hearing loss, sensorineural, unspecified", code: "H90.5", category: "Ear" },
  { name: "Malnutrition, unspecified", code: "E46", category: "Nutritional" },
  { name: "Dehydration", code: "E86.0", category: "Nutritional" },
  { name: "Hyperkalemia", code: "E87.5", category: "Nutritional" },
  { name: "Hypokalemia", code: "E87.6", category: "Nutritional" }
];

const seedDB = async () => {
  try {
    await Illness.deleteMany({});
    await Illness.insertMany(illnesses);
    console.log("✅ Illness Database Seeded!");
    process.exit();
  } catch (err) {
    console.error("❌ Seeding Error:", err);
    process.exit(1);
  }
};

seedDB();
