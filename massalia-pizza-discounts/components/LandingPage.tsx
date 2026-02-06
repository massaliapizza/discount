import React, { useState } from 'react';

// PASTE YOUR SHEET.BEST OR SHEETDB URL HERE
// Example: "https://sheet.best/api/sheets/8b9s8-....-....."
const SHEET_API_URL = "https://api.sheetbest.com/sheets/607a9490-10b4-4a57-9060-e75a384b5318";

interface LandingPageProps {
  onSuccess: () => void;
}

export default function LandingPage({ onSuccess }: LandingPageProps) {
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [consent, setConsent] = useState(true); // Default to checked
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Simple formatter for (XXX) XXX-XXXX
  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, ''); // Remove non-digits
    
    // Limit to 10 digits
    if (value.length > 10) value = value.slice(0, 10);
    
    // Format
    let formattedValue = '';
    if (value.length === 0) {
      formattedValue = '';
    } else if (value.length <= 3) {
      formattedValue = `(${value}`;
    } else if (value.length <= 6) {
      formattedValue = `(${value.slice(0, 3)}) ${value.slice(3)}`;
    } else {
      formattedValue = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
    }

    setPhone(formattedValue);
    if (error) setError('');
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (error) setError('');
  };

  const handleConsentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConsent(e.target.checked);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // DIRECT DOM ACCESS as requested to ensure we get the absolute latest value
    const emailInput = document.getElementById('email-input') as HTMLInputElement;
    const phoneInput = document.getElementById('phone-input') as HTMLInputElement;
    const consentInput = document.getElementById('marketing-consent') as HTMLInputElement;

    const finalEmail = emailInput ? emailInput.value : email;
    const finalPhone = phoneInput ? phoneInput.value : phone;
    const finalConsent = consentInput ? (consentInput.checked ? 'Yes' : 'No') : (consent ? 'Yes' : 'No');

    // Basic validation
    if (!finalEmail || !finalEmail.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    if (finalPhone.length < 14) { // (555) 555-5555 is 14 chars
      setError('Please enter a valid 10-digit phone number.');
      return;
    }
    
    setIsLoading(true);
    setError(''); // Clear previous errors

    try {
      // Data mapping matches exact headers expected in Google Sheet
      const data = {
        "Date": new Date().toLocaleString(),
        "Email": finalEmail,
        "Phone": finalPhone,
        "Consent": finalConsent
      };

      // Log data to console for verification
      console.log("Submitting Data to Sheet.best:", data);

      // Sheet.best requires an array of objects to add a row correctly
      const payload = [data];

      const response = await fetch(SHEET_API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        onSuccess();
      } else {
        // Log the full error response for debugging
        const errorText = await response.text();
        console.error("Sheet.best Error Response:", errorText);
        throw new Error(`Server responded with ${response.status}: ${errorText}`);
      }

    } catch (err: any) {
      console.error("Submission error:", err);
      // Display the actual error message for debugging
      setError(`Submission failed: ${err.message || 'Please check your connection.'}`);
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-[480px] flex flex-col items-center gap-8 font-vietnam animate-in fade-in zoom-in duration-500">
      <main className="w-full bg-card-dark rounded-xl p-8 flex flex-col gap-6 shadow-2xl border border-white/5">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold leading-tight text-white">Get 15% Off Your First Order</h2>
          <p className="text-lg text-white/80 font-medium">Enter your details below</p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col gap-4">
            <div className="relative">
              <input
                id="email-input"
                required
                type="email"
                value={email}
                onChange={handleEmailChange}
                className={`w-full h-[60px] bg-black border ${error && !email.includes('@') ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 text-white text-lg focus-white transition-all placeholder:text-white/20 text-left`}
                placeholder="email@example.com"
              />
            </div>

            <div className="relative">
              <input
                id="phone-input"
                required
                type="tel"
                value={phone}
                onChange={handlePhoneChange}
                className={`w-full h-[60px] bg-black border ${error && phone.length < 14 ? 'border-red-500' : 'border-white/10'} rounded-lg px-4 text-white text-lg focus-white transition-all placeholder:text-white/20 text-left`}
                placeholder="(514) 555-1234"
              />
            </div>
          </div>
          
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <div className="flex flex-col items-center gap-2 mt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-[60px] bg-black border border-white/20 text-white font-bold text-lg rounded-lg hover:bg-neutral-900 hover:border-white/40 disabled:opacity-70 disabled:cursor-not-allowed transition-all uppercase tracking-wider flex items-center justify-center"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                  Sending...
                </span>
              ) : (
                "CLAIM MY 15% DISCOUNT"
              )}
            </button>
            <div className="flex items-center gap-3 w-full px-1 pt-1 justify-center">
              <input
                id="marketing-consent"
                type="checkbox"
                checked={consent}
                onChange={handleConsentChange}
                className="w-5 h-5 rounded border-white/20 bg-white/5 focus:ring-offset-0 focus:ring-2 transition-colors cursor-pointer"
              />
              <label htmlFor="marketing-consent" className="text-sm text-neutral-400 cursor-pointer select-none">
                Keep me updated with news and offers.
              </label>
            </div>
          </div>
        </form>

        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined text-brand-green text-xl">check_circle</span>
            <span className="text-base font-medium text-white">Certified Kosher (MK)</span>
          </div>
        </div>
      </main>

      <footer className="text-center space-y-3">
        <div className="flex items-center justify-center gap-3">
          <span className="material-symbols-outlined text-white text-2xl">call</span>
          <p className="text-lg font-medium text-white">438-531-5526</p>
        </div>
        <div className="flex items-center justify-center gap-3">
          <span className="material-symbols-outlined text-white text-2xl">location_on</span>
          <p className="text-lg font-medium text-white">4175, rue Jean Talon</p>
        </div>
      </footer>
    </div>
  );
}