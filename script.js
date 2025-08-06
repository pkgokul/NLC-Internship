document.getElementById("eligibilityForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const income = parseFloat(document.getElementById("income").value);
  const loanAmount = parseFloat(document.getElementById("loanAmount").value);
  const creditScore = parseInt(document.getElementById("creditScore").value);
  const employment = document.getElementById("employment").value;
  const existingLoans = parseFloat(document.getElementById("existingLoans").value);
  const resultBox = document.getElementById("result");

  let eligible = true;
  let messages = [];

  if (employment === "unemployed") {
    eligible = false;
    messages.push("Employment status is not eligible.");
  }

  if (income < 15000) {
    eligible = false;
    messages.push("Income too low. Minimum ₹15,000 required.");
  }

  const loanToIncomeRatio = loanAmount / income;
  if (loanToIncomeRatio > 10) {
    eligible = false;
    messages.push("Loan amount too high compared to income.");
  }

  if (creditScore < 650) {
    eligible = false;
    messages.push("Credit score is below minimum requirement (650).");
  }

  if (existingLoans > income * 0.4) {
    eligible = false;
    messages.push("Existing EMIs exceed 40% of your income.");
  }

  resultBox.style.display = "block";
  if (eligible) {
    resultBox.style.color = "#299170ff";
    resultBox.innerHTML = `
      ✅ <strong>Congratulations!</strong> You are <strong>eligible</strong> for the loan.<br>
      Your financial profile meets our basic criteria.
    `;
  } else {
    resultBox.style.color = "#f21212ff";
    resultBox.innerHTML = `
      ❌ <strong>Not Eligible</strong> for the loan.<br>
      Please review the reasons below:<br><br>
      <ul>${messages.map(msg => `<li>${msg}</li>`).join("")}</ul>
    `;
  }
});
