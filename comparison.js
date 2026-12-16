"use strict";

const control = document.querySelector("#model-control");
const selector = document.querySelector("#model");
const models = {
  random_forest: { name: "随机森林", tn: 688, fp: 0, fn: 104, tp: 7 },
  logistic_regression: { name: "逻辑回归", tn: 676, fp: 12, fn: 89, tp: 22 },
  majority_baseline: { name: "多数类基线", tn: 688, fp: 0, fn: 111, tp: 0 },
};

selector.addEventListener("change", () => {
  const row = models[selector.value];
  for (const key of ["tn", "fp", "fn", "tp"]) {
    document.querySelector("#" + key).textContent = row[key];
  }
  document.querySelector("#matrix-caption").textContent = row.name + "混淆矩阵";
  document.querySelector("#matrix-note").textContent =
    row.name + "识别出 " + row.tp + "/111 次死亡，漏判 " + row.fn + " 次，误报 " + row.fp + " 次。";
});
control.hidden = false;
