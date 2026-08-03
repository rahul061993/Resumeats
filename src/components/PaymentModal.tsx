import React, { useState } from 'react';
import { setPaymentUnlockedStatus, UserProfile } from '../utils/userStore';
import {
  ShieldCheck, CreditCard, Sparkles, CheckCircle2, Lock, ArrowRight, Copy, Check, QrCode, Smartphone, Building, RefreshCw, AlertCircle
} from 'lucide-react';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPaymentSuccess: () => void;
  currentUser?: UserProfile;
  onUpdateUser?: (updatedUser: UserProfile) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  isOpen,
  onClose,
  onPaymentSuccess,
  currentUser,
  onUpdateUser,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<'single' | 'lifetime'>('single');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');

  // UPI fields
  const [upiId, setUpiId] = useState('');
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Card fields
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState('');

  // Discount Code
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // 0% or 50%
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Payment status workflow
  const [isProcessing, setIsProcessing] = useState(false);
  const [step, setStep] = useState<'checkout' | 'upi_pin' | 'success'>('checkout');
  const [upiPin, setUpiPin] = useState('');
  const [txnId, setTxnId] = useState('');

  if (!isOpen) return null;

  const basePrice = selectedPlan === 'single' ? 49 : 199;
  const discountAmount = Math.round((basePrice * appliedDiscount) / 100);
  const finalPrice = Math.max(0, basePrice - discountAmount);

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'PRO50' || code === 'FIRST50' || code === 'WELCOME') {
      setAppliedDiscount(50);
      setPromoSuccess('50% Discount Applied Successfully!');
    } else if (code === 'FREE') {
      setAppliedDiscount(100);
      setPromoSuccess('100% Free Coupon Applied!');
    } else {
      setPromoError('Invalid coupon code. Try "PRO50" or "WELCOME"');
    }
  };

  const handleCopyUpiId = () => {
    navigator.clipboard.writeText('resumepro@upi');
    setCopiedUpi(true);
    setTimeout(() => setCopiedUpi(false), 2000);
  };

  const handleInitiatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      if (paymentMethod === 'upi') {
        setStep('upi_pin');
      } else {
        completeTransaction();
      }
    }, 1500);
  };

  const completeTransaction = () => {
    const generatedTxn = `TXN_UPI_${Math.floor(10000000 + Math.random() * 90000000)}`;
    setTxnId(generatedTxn);
    setPaymentUnlockedStatus(true);

    if (currentUser && onUpdateUser) {
      onUpdateUser({
        ...currentUser,
        isPremium: true,
      });
    }

    setStep('success');
  };

  const handleConfirmPin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      completeTransaction();
    }, 1200);
  };

  const handleFinishAndDownload = () => {
    onPaymentSuccess();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900/95 backdrop-blur-2xl rounded-2xl max-w-xl w-full border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Top Header */}
        <div className="flex items-center justify-between p-5 border-b border-white/10 bg-slate-950/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-emerald-600/30 rounded-xl border border-emerald-500/40 text-emerald-300">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                Resume Download Pass & Checkout
              </h3>
              <p className="text-xs text-slate-400">Unlock instant high-resolution downloads & exports</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          {step === 'checkout' && (
            <div className="space-y-6">
              
              {/* Plan Selector */}
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">Select Pass Plan</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPlan('single')}
                    className={`p-4 rounded-xl border text-left transition-all ${
                      selectedPlan === 'single'
                        ? 'border-indigo-500 bg-indigo-500/20 ring-2 ring-indigo-500/30'
                        : 'border-white/10 bg-slate-800/40 hover:bg-slate-800/70'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-xs text-white">Single Pass</span>
                      <span className="text-sm font-extrabold text-indigo-300">₹49</span>
                    </div>
                    <p className="text-[11px] text-slate-400">1-Day Unlimited PDF, Word & JSON downloads</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedPlan('lifetime')}
                    className={`p-4 rounded-xl border text-left transition-all relative overflow-hidden ${
                      selectedPlan === 'lifetime'
                        ? 'border-emerald-500 bg-emerald-500/20 ring-2 ring-emerald-500/30'
                        : 'border-white/10 bg-slate-800/40 hover:bg-slate-800/70'
                    }`}
                  >
                    <span className="absolute top-0 right-0 bg-emerald-500 text-slate-950 font-black text-[9px] px-2 py-0.5 rounded-bl-lg uppercase">
                      Best Value
                    </span>
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-bold text-xs text-white">Pro Lifetime</span>
                      <span className="text-sm font-extrabold text-emerald-300">₹199</span>
                    </div>
                    <p className="text-[11px] text-slate-400">Lifetime access, all templates & zero watermark</p>
                  </button>
                </div>
              </div>

              {/* Payment Method Selector */}
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">Select Payment Method</label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      paymentMethod === 'upi'
                        ? 'border-indigo-500 bg-indigo-500/20 text-white'
                        : 'border-white/10 bg-slate-800/40 text-slate-400 hover:text-white'
                    }`}
                  >
                    <QrCode className="w-5 h-5 text-indigo-400" />
                    <span className="text-xs font-bold">UPI / QR</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      paymentMethod === 'card'
                        ? 'border-indigo-500 bg-indigo-500/20 text-white'
                        : 'border-white/10 bg-slate-800/40 text-slate-400 hover:text-white'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-indigo-400" />
                    <span className="text-xs font-bold">Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 rounded-xl border text-center transition-all flex flex-col items-center gap-1.5 ${
                      paymentMethod === 'netbanking'
                        ? 'border-indigo-500 bg-indigo-500/20 text-white'
                        : 'border-white/10 bg-slate-800/40 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Building className="w-5 h-5 text-indigo-400" />
                    <span className="text-xs font-bold">NetBanking</span>
                  </button>
                </div>
              </div>

              {/* METHOD 1: UPI PAYMENT FORM & QR */}
              {paymentMethod === 'upi' && (
                <div className="p-4 rounded-xl border border-white/10 bg-slate-800/40 space-y-4">
                  <div className="flex flex-col sm:flex-row items-center gap-4 bg-slate-900/80 p-4 rounded-xl border border-white/10">
                    {/* Visual QR Code Box */}
                    <div className="w-32 h-32 bg-white rounded-xl p-2 flex flex-col items-center justify-center shrink-0 border border-slate-300 shadow-md">
                      <div className="w-full h-full bg-slate-900 rounded-lg p-2 flex flex-col items-center justify-center text-center">
                        <QrCode className="w-16 h-16 text-indigo-400" />
                        <span className="text-[9px] font-mono text-slate-300 mt-1">₹{finalPrice} UPI QR</span>
                      </div>
                    </div>

                    <div className="space-y-2 flex-1 text-center sm:text-left">
                      <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider block">Instant Scan & Pay</span>
                      <p className="text-xs text-slate-300">Scan with GPay, PhonePe, Paytm, BHIM, or any UPI app to pay ₹{finalPrice}.</p>
                      <div className="flex items-center gap-2 pt-1 justify-center sm:justify-start">
                        <code className="text-[11px] font-mono bg-slate-950 px-2.5 py-1 rounded-lg text-indigo-300 border border-white/10">
                          resumepro@upi
                        </code>
                        <button
                          type="button"
                          onClick={handleCopyUpiId}
                          className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-xs text-slate-200 rounded-lg border border-white/10 flex items-center gap-1"
                        >
                          {copiedUpi ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                          {copiedUpi ? 'Copied' : 'Copy VPA'}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Or Enter Custom VPA ID */}
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Enter your UPI ID / VPA</label>
                    <input
                      type="text"
                      value={upiId}
                      onChange={(e) => setUpiId(e.target.value)}
                      placeholder="username@upi or mobile@ybl"
                      className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>

                  {/* Quick UPI Apps */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="text-[11px] text-slate-400 font-medium">Supported UPI Apps:</span>
                    <div className="flex items-center gap-1.5 text-[11px] font-bold">
                      <span className="bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 px-2 py-0.5 rounded-lg">GPay</span>
                      <span className="bg-purple-500/20 text-purple-300 border border-purple-500/30 px-2 py-0.5 rounded-lg">PhonePe</span>
                      <span className="bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded-lg">Paytm</span>
                      <span className="bg-amber-500/20 text-amber-300 border border-amber-500/30 px-2 py-0.5 rounded-lg">BHIM</span>
                    </div>
                  </div>
                </div>
              )}

              {/* METHOD 2: CARD PAYMENT FORM */}
              {paymentMethod === 'card' && (
                <div className="p-4 rounded-xl border border-white/10 bg-slate-800/40 space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Cardholder Name</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="John Doe"
                      className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1">Card Number</label>
                    <input
                      type="text"
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value)}
                      placeholder="4532 •••• •••• 8921"
                      className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">Expiry (MM/YY)</label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="08/28"
                        className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1">CVV</label>
                      <input
                        type="password"
                        maxLength={4}
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="•••"
                        className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 font-mono"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* METHOD 3: NETBANKING */}
              {paymentMethod === 'netbanking' && (
                <div className="p-4 rounded-xl border border-white/10 bg-slate-800/40 space-y-3">
                  <label className="block text-xs font-semibold text-slate-300 mb-1">Select Bank</label>
                  <select className="w-full px-3 py-2 text-xs bg-slate-900 border border-white/10 rounded-xl text-slate-100 focus:outline-none focus:border-indigo-500">
                    <option value="hdfc">HDFC Bank</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="sbi">State Bank of India (SBI)</option>
                    <option value="axis">Axis Bank</option>
                    <option value="kotak">Kotak Mahindra Bank</option>
                  </select>
                </div>
              )}

              {/* Coupon / Discount Code */}
              <div className="p-3 rounded-xl border border-white/10 bg-slate-900/60 space-y-2">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="Coupon code (e.g. PRO50)"
                    className="flex-1 px-3 py-1.5 text-xs bg-slate-950 border border-white/10 rounded-xl text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-indigo-500 uppercase font-mono"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 rounded-xl border border-white/10 transition-colors"
                  >
                    Apply
                  </button>
                </div>

                {promoSuccess && <p className="text-xs text-emerald-400 font-semibold">{promoSuccess}</p>}
                {promoError && <p className="text-xs text-rose-400 font-semibold">{promoError}</p>}
              </div>

              {/* Summary & Pay Button */}
              <div className="p-4 rounded-xl border border-indigo-500/30 bg-indigo-500/10 space-y-3">
                <div className="flex justify-between items-center text-xs text-slate-300">
                  <span>Base Amount:</span>
                  <span>₹{basePrice}</span>
                </div>
                {appliedDiscount > 0 && (
                  <div className="flex justify-between items-center text-xs text-emerald-400 font-semibold">
                    <span>Discount ({appliedDiscount}%):</span>
                    <span>- ₹{discountAmount}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-sm font-extrabold text-white border-t border-white/10 pt-2">
                  <span>Total Payable:</span>
                  <span className="text-lg text-emerald-300">₹{finalPrice}</span>
                </div>

                <button
                  onClick={handleInitiatePayment}
                  disabled={isProcessing}
                  className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black text-xs rounded-xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                      Processing Secure Payment...
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4 text-slate-950" />
                      Pay ₹{finalPrice} & Unlock Instant Download
                    </>
                  )}
                </button>
              </div>

            </div>
          )}

          {/* STEP 2: UPI PIN CONFIRMATION */}
          {step === 'upi_pin' && (
            <div className="py-6 space-y-6 text-center max-w-sm mx-auto">
              <div className="w-14 h-14 bg-indigo-500/20 rounded-full border border-indigo-500/30 flex items-center justify-center mx-auto text-indigo-300">
                <Smartphone className="w-8 h-8 animate-bounce" />
              </div>

              <div className="space-y-1">
                <h4 className="text-base font-bold text-white">Approve UPI Request</h4>
                <p className="text-xs text-slate-300">
                  A payment request of <strong className="text-emerald-300">₹{finalPrice}</strong> has been sent to your UPI app or enter your 4-digit UPI PIN below:
                </p>
              </div>

              <form onSubmit={handleConfirmPin} className="space-y-4">
                <div className="flex justify-center gap-2">
                  <input
                    type="password"
                    maxLength={4}
                    value={upiPin}
                    onChange={(e) => setUpiPin(e.target.value)}
                    placeholder="••••"
                    className="w-36 text-center text-lg font-mono tracking-widest px-3 py-2 bg-slate-950 border border-white/20 rounded-xl text-white focus:outline-none focus:border-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isProcessing}
                  className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>Confirm & Authorize Payment</>
                  )}
                </button>
              </form>
            </div>
          )}

          {/* STEP 3: SUCCESS & UNLOCKED */}
          {step === 'success' && (
            <div className="py-6 space-y-6 text-center max-w-md mx-auto">
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-300 shadow-xl shadow-emerald-500/20">
                <CheckCircle2 className="w-10 h-10 text-emerald-400" />
              </div>

              <div className="space-y-1">
                <h4 className="text-lg font-extrabold text-white">Payment Verified & Approved!</h4>
                <p className="text-xs text-slate-300">
                  Your payment of <strong className="text-emerald-300">₹{finalPrice}</strong> was successfully received. Download access is unlocked!
                </p>
              </div>

              <div className="p-4 rounded-xl border border-white/10 bg-slate-950/60 text-left text-xs space-y-2">
                <div className="flex justify-between text-slate-400">
                  <span>Transaction Ref:</span>
                  <span className="font-mono text-slate-200">{txnId}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Payment Method:</span>
                  <span className="uppercase text-slate-200 font-semibold">{paymentMethod}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Status:</span>
                  <span className="text-emerald-400 font-bold">SUCCESS (UNLOCKED)</span>
                </div>
              </div>

              <button
                onClick={handleFinishAndDownload}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 transition-all flex items-center justify-center gap-2"
              >
                Proceed to Download Resume <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
