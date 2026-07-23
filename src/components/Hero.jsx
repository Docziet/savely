function Hero() {
  const appName = "Savely";
  const tagline = "Your Personal Finance Companion";
  const income = 250000;
  const expenses = 80000;

  return (
    <div className="hero">
      <h1>Welcome to {appName}</h1>
      <p>{tagline}</p>
      <p>Income: N{income}</p>
      <p>Expenses: N{expenses}</p>
      <p>Total: N{(income + expenses)}</p>
      <p>Savings: N{(income - expenses)}</p>
    </div>
  );
}

export default Hero;