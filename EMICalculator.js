import React, { useState } from 'react';
import './EMICalculator.css';

function EMICalculator() {
  const [loanAmount, setLoanAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [emi, setEmi] = useState(null);
  const [totalInterest, setTotalInterest] = useState(null);

  const calculateEMI = () => {
    const P = parseFloat(loanAmount);
    const annualRate = parseFloat(interestRate);
    const N = parseInt(tenure);

    if (isNaN(P) || P <= 0 || isNaN(annualRate) || annualRate <= 0 || isNaN(N) || N <= 0) {
      alert('Please enter valid positive numbers for all fields.');
      return;
    }

    const R = annualRate / 12 / 100;
    const emiValue = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
    const totalPayment = emiValue * N;
    const interest = totalPayment - P;

    setEmi(emiValue.toFixed(2));
    setTotalInterest(interest.toFixed(2));
  };

  return (
    <div className="calculator-container">
      <h2>EMI Calculator</h2>
      <input
        type="number"
        placeholder="Loan Amount"
        value={loanAmount}
        onChange={(e) => setLoanAmount(e.target.value)}
      />
      <input
        type="number"
        placeholder="Annual Interest Rate (%)"
        value={interestRate}
        onChange={(e) => setInterestRate(e.target.value)}
      />
      <input
        type="number"
        placeholder="Loan Tenure (months)"
        value={tenure}
        onChange={(e) => setTenure(e.target.value)}
      />
      <button onClick={calculateEMI}>Calculate EMI</button>

      {emi && (
        <div className="result">
          <p><strong>Loan Amount:</strong> ₹{loanAmount}</p>
          <p><strong>EMI:</strong> ₹{emi}</p>
          <p><strong>Total Interest:</strong> ₹{totalInterest}</p>
        </div>
      )}
    </div>
  );
}

export default EMICalculator;
