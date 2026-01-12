import { useState, useEffect } from 'react';
import Header from "@/components/header/Header";
import Footer from "@/components/footer/Footer";
import Card from "@/components/card/Card";
import Metadata from "@/components/metadata/Metadata";
import { ApiData } from "@/types/types";

export default function Home() {
  const [rates, setRates] = useState<Record<string, number>>({});
  const [amount, setAmount] = useState<number | ''>('');
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const [visible, setVisible] = useState(false);
  const [baseCurrency, setBaseCurrency] = useState('EUR');
  const [errorMsg, setErrorMsg] = useState(''); // NEW: Error state

  const symbols: Record<string, string> = {
    USD: '$', GBP: '£', JPY: '¥', AUD: 'A$', CAD: 'CA$', MXN: '$', EUR: '€'
  };

  const currencyList = ['USD', 'MXN', 'EUR', 'GBP', 'CAD', 'AUD', 'JPY'];
  const currenciesToShow = currencyList.filter(c => c !== baseCurrency);

  useEffect(() => {
    setLoading(true);
    setErrorMsg(''); // Reset error
    
    // I'm logging this to the console so you can see if the fetch actually starts
    console.log(`fetching rates for base: ${baseCurrency}...`);

    fetch(`/api/rates?base=${baseCurrency}`)
      .then(res => {
        if (!res.ok) throw new Error(`API Error: ${res.status}`);
        return res.json();
      })
      .then((data: ApiData) => {
        console.log("API Data received:", data); // DEBUG: Check what the API sent

        if (data && data.rates && Object.keys(data.rates).length > 0) {
          setRates(data.rates);
          
          if (data.timestamp) {
            const date = new Date(data.timestamp * 1000);
            setLastUpdated(date.toLocaleString());
          }
        } else {
            console.warn("Rates are empty!");
            setErrorMsg("La API respondió, pero no trajo tasas de cambio.");
        }
        setLoading(false);
        setTimeout(() => setVisible(true), 100);
      })
      .catch(err => {
        console.error("Fetch error:", err);
        setErrorMsg(`Error de conexión: ${err.message}`);
        setLoading(false); 
      });
  }, [baseCurrency]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setAmount(val === '' ? '' : parseFloat(val));
  };

  const handleBaseChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setBaseCurrency(e.target.value);
  };

  // --- DIAGNOSTIC HELPER ---
  const getRate = (code: string): number => {
    // Force lowercase/uppercase check just in case
    if (code === 'EUR') return rates['EUR'] || 1;
    return rates[code] || 0;
  };

  return (
    <>
      <Metadata title="Exchanger" description="Dashboard" />
      <Header />

      <main style={{ padding: "40px", maxWidth: "1200px", margin: "80px auto 0" }}>
        
        {/* --- ERROR DEBUG BOX --- */}
        {errorMsg && (
          <div style={{ padding: "20px", background: "#ffebee", color: "#c62828", border: "1px solid #ef9a9a", borderRadius: "8px", marginBottom: "20px" }}>
            <strong>Algo salió mal:</strong> {errorMsg}
          </div>
        )}

        <section style={{ marginBottom: "20px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "15px" }}>
            <h3 style={{ fontSize: "1.5rem", fontWeight: "bold", margin: 0 }}>Converting from</h3>
            <select 
              value={baseCurrency}
              onChange={handleBaseChange}
              style={{ fontSize: "1.5rem", fontWeight: "bold", padding: "5px 10px", borderRadius: "6px", border: "2px solid #eaeaea" }}
            >
              {currencyList.map(curr => <option key={curr} value={curr}>{curr}</option>)}
            </select>
          </div>
          
          <input 
            type="number" 
            placeholder={`Enter ${baseCurrency} Amount...`}
            value={amount}
            onChange={handleInputChange}
            style={{ width: "100%", padding: "20px", fontSize: "1.5rem", border: "none", borderRadius: "6px", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}
          />
        </section>

        <section style={{ 
          display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: "20px",
          opacity: visible ? 1 : 0, transition: "opacity 0.5s ease"
        }}>
          {loading ? (
            <p>Loading rates...</p>
          ) : (
            currenciesToShow.map((code) => {
              const baseRate = getRate(baseCurrency);
              const targetRate = getRate(code);
              
              // DEBUG: I'm logging the calculation for the first currency to help you debug
              if (code === currenciesToShow[0]) {
                 console.log(`Calc: ${code} (${targetRate}) / ${baseCurrency} (${baseRate})`);
              }

              const crossRate = baseRate > 0 ? (targetRate / baseRate) : 0;

              return (
                <Card 
                  key={code}
                  currencyCode={code}
                  rate={crossRate} 
                  amount={amount === '' ? 0 : amount}
                  symbol={symbols[code] || '$'}
                />
              );
            })
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}