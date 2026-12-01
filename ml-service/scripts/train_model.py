"""Train a transparent baseline using a student-wise split to prevent leakage."""
from pathlib import Path
import json, os, joblib, pandas as pd
from sklearn.impute import SimpleImputer
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import precision_recall_fscore_support, confusion_matrix
from sklearn.model_selection import GroupShuffleSplit
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import StandardScaler

ROOT=Path(__file__).resolve().parents[1]
DATA=Path(os.getenv("DATASET_PATH",str(ROOT.parent/"datasets"/"PersonalizedStudyPlanner_AIML_1000_Students.csv")))
OUT=ROOT/"artifacts"; OUT.mkdir(exist_ok=True)
# Deliberately exclude current correct/incorrect counts and accuracy. In the supplied
# CSV those fields can help define the contemporaneous weakness label; using them
# would overstate predictive performance through target leakage.
FEATURES=["quiz_attempts","questions_attempted","study_hours_per_week"]
def main():
    if not DATA.exists(): raise FileNotFoundError(f"Dataset not found: {DATA}")
    df=pd.read_csv(DATA); missing=set(FEATURES+["student_id","weakness_level"])-set(df.columns)
    if missing: raise ValueError(f"Unexpected CSV schema; missing {sorted(missing)}")
    x=df[FEATURES].apply(pd.to_numeric,errors="coerce"); y=(df["weakness_level"].astype(str).str.upper()=="HIGH").astype(int)
    train_idx,test_idx=next(GroupShuffleSplit(n_splits=1,test_size=.2,random_state=42).split(x,y,groups=df["student_id"]))
    pipeline=Pipeline([("impute",SimpleImputer(strategy="median")),("scale",StandardScaler()),("classifier",LogisticRegression(max_iter=1000,class_weight="balanced",random_state=42))])
    pipeline.fit(x.iloc[train_idx],y.iloc[train_idx]); pred=pipeline.predict(x.iloc[test_idx]); p,r,f,_=precision_recall_fscore_support(y.iloc[test_idx],pred,average="binary",zero_division=0)
    report={"dataset":str(DATA),"rows":int(len(df)),"train_rows":int(len(train_idx)),"test_rows":int(len(test_idx)),"target":"weakness_level == HIGH","metrics":{"precision":round(float(p),4),"recall":round(float(r),4),"f1":round(float(f),4)},"confusion_matrix":confusion_matrix(y.iloc[test_idx],pred).tolist(),"note":"Development evaluation on supplied data; not a real-world accuracy claim."}
    joblib.dump({"pipeline":pipeline,"features":FEATURES,"version":"weakness-baseline-1","evaluation":report},OUT/"weakness_model.joblib")
    (OUT/"evaluation.json").write_text(json.dumps(report,indent=2),encoding="utf-8"); print(json.dumps(report,indent=2))
if __name__=="__main__":main()
