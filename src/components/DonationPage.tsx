'use client';

import React, { useState, useEffect } from 'react';
import { ChevronDown, CreditCard, Lock, Shield } from 'lucide-react';
import Image from 'next/image';

const DonationPage = () => {
  const [email, setEmail] = useState('');
  const [joinNewsletter, setJoinNewsletter] = useState('Yes, keep me in the loop!');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvc, setCvc] = useState('');
  const [cardholderName, setCardholderName] = useState('');
  const [country, setCountry] = useState('Sri Lanka');
  const [saveInfo, setSaveInfo] = useState(false);
  const [cardType, setCardType] = useState<string | null>(null);
  const [isCardValid, setIsCardValid] = useState<boolean>(false);
  const [showCvcTooltip, setShowCvcTooltip] = useState<boolean>(false);
  
  // Amount state and modal
  const [donationAmount, setDonationAmount] = useState(20.25);
  const [showAmountModal, setShowAmountModal] = useState(false);
  const [tempAmount, setTempAmount] = useState('');

  // Card validation and formatting functions
  const detectCardType = (number: string) => {
    const cleaned = number.replace(/\s/g, '');
    if (/^4/.test(cleaned)) return 'visa';
    if (/^5[1-5]/.test(cleaned) || /^2[2-7]/.test(cleaned)) return 'mastercard';
    if (/^3[47]/.test(cleaned)) return 'amex';
    if (/^35/.test(cleaned)) return 'jcb';
    return null;
  };

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '');
    const match = cleaned.match(/\d{1,4}/g);
    if (match) {
      return match.join(' ').substr(0, 19);
    }
    return cleaned;
  };

  const formatExpiryDate = (value: string) => {
    const cleaned = value.replace(/\D/g, '');
    if (cleaned.length >= 2) {
      return cleaned.substring(0, 2) + (cleaned.length > 2 ? ' / ' + cleaned.substring(2, 4) : '');
    }
    return cleaned;
  };

  const validateCardNumber = (number: string) => {
    const cleaned = number.replace(/\s/g, '');
    if (cleaned.length < 13 || cleaned.length > 19) return false;
    
    let sum = 0;
    let alternate = false;
    for (let i = cleaned.length - 1; i >= 0; i--) {
      let n = parseInt(cleaned.charAt(i), 10);
      if (alternate) {
        n *= 2;
        if (n > 9) n = (n % 10) + 1;
      }
      sum += n;
      alternate = !alternate;
    }
    return (sum % 10) === 0;
  };

  // Auto-fill demo data
  const autoFillDemo = () => {
    setCardNumber('4532 1234 5678 9012');
    setExpiryDate('12 / 25');
    setCvc('123');
    setCardholderName('JOHN DOE');
  };

  // Clear all fields
  const clearFields = () => {
    setCardNumber('');
    setExpiryDate('');
    setCvc('');
    setCardholderName('');
  };

  // Handle card number input
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value);
    setCardNumber(formatted);
    const type = detectCardType(formatted);
    setCardType(type);
    setIsCardValid(validateCardNumber(formatted));
  };

  // Handle expiry date input
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatExpiryDate(e.target.value);
    setExpiryDate(formatted);
  };

  // Handle CVC input
  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '');
    setCvc(value.substring(0, cardType === 'amex' ? 4 : 3));
  };

  const handleDonate = () => {
    console.log('Processing donation...');
  };

  const handleChangeAmount = () => {
    setTempAmount(donationAmount.toString());
    setShowAmountModal(true);
  };

  const handleUpdateAmount = () => {
    const amount = parseFloat(tempAmount);
    if (!isNaN(amount) && amount > 0) {
      setDonationAmount(amount);
    }
    setShowAmountModal(false);
    setTempAmount('');
  };

  const handleCancelAmount = () => {
    setShowAmountModal(false);
    setTempAmount('');
  };

  // Card brand components
  const VisaIcon = () => (
    <div className="w-10 h-6 bg-blue-600 rounded flex items-center justify-center">
      <span className="text-white text-xs font-bold">VISA</span>
    </div>
  );

  const MastercardIcon = () => (
    <div className="w-10 h-6 bg-white rounded border flex items-center justify-center relative overflow-hidden">
      <div className="w-4 h-4 bg-red-500 rounded-full absolute -left-1"></div>
      <div className="w-4 h-4 bg-orange-400 rounded-full absolute -right-1 opacity-90"></div>
    </div>
  );

  const AmexIcon = () => (
    <div className="w-10 h-6 bg-blue-500 rounded flex items-center justify-center">
      <span className="text-white text-xs font-bold">AMEX</span>
    </div>
  );

  const JcbIcon = () => (
    <div className="w-10 h-6 bg-green-600 rounded flex items-center justify-center">
      <span className="text-white text-xs font-bold">JCB</span>
    </div>
  );

  const GooglePayIcon = () => (
    <div className="w-12 h-6 bg-white border border-gray-300 rounded flex items-center justify-center">
      <svg width="40" height="16" viewBox="0 0 40 16" fill="none">
        <path d="M19.526 2.635v4.083h2.518c.6 0 1.096-.202 1.488-.605.403-.402.605-.882.605-1.438 0-.537-.202-1.006-.605-1.398-.392-.403-.888-.605-1.488-.605h-2.518zm0 5.52v4.736h-1.504V1.198h4.022c1.078 0 2.009.37 2.791 1.108.793.729 1.189 1.643 1.189 2.744 0 1.101-.396 2.025-1.189 2.764-.782.729-1.713 1.099-2.791 1.099h-2.518v.002z" fill="#5F6368"/>
        <path d="M28.732 8.309c0 .661.263 1.222.79 1.684.526.451 1.132.677 1.817.677.685 0 1.291-.226 1.817-.677.537-.462.806-1.023.806-1.684s-.269-1.222-.806-1.684c-.526-.451-1.132-.677-1.817-.677-.685 0-1.291.226-1.817.677-.527.462-.79 1.023-.79 1.684zm4.817 0c0 .44-.153.814-.459 1.12-.317.317-.691.474-1.121.474-.43 0-.804-.158-1.121-.474-.317-.306-.475-.68-.475-1.12s.158-.814.475-1.12c.317-.317.691-.474 1.121-.474.43 0 .804.158 1.121.474.306.306.459.68.459 1.12z" fill="#EA4335"/>
        <path d="M35.85 8.309c0 .661.263 1.222.79 1.684.526.451 1.132.677 1.817.677.685 0 1.291-.226 1.817-.677.537-.462.806-1.023.806-1.684s-.269-1.222-.806-1.684c-.526-.451-1.132-.677-1.817-.677-.685 0-1.291.226-1.817.677-.527.462-.79 1.023-.79 1.684zm4.817 0c0 .44-.153.814-.459 1.12-.317.317-.691.474-1.121.474-.43 0-.804-.158-1.121-.474-.317-.306-.475-.68-.475-1.12s.158-.814.475-1.12c.317-.317.691-.474 1.121-.474.43 0 .804.158 1.121.474.306.306.459.68.459 1.12z" fill="#FBBC04"/>
        <path d="M13.617 8.309c0 .661.263 1.222.79 1.684.526.451 1.132.677 1.817.677.685 0 1.291-.226 1.817-.677.537-.462.806-1.023.806-1.684s-.269-1.222-.806-1.684c-.526-.451-1.132-.677-1.817-.677-.685 0-1.291.226-1.817.677-.527.462-.79 1.023-.79 1.684zm4.817 0c0 .44-.153.814-.459 1.12-.317.317-.691.474-1.121.474-.43 0-.804-.158-1.121-.474-.317-.306-.475-.68-.475-1.12s.158-.814.475-1.12c.317-.317.691-.474 1.121-.474.43 0 .804.158 1.121.474.306.306.459.68.459 1.12z" fill="#34A853"/>
        <path d="M6.468 5.905v1.405H9.94c-.044.633-.251 1.124-.619 1.473-.473.473-1.21.985-2.853.985-2.272 0-4.049-1.833-4.049-4.105s1.777-4.105 4.049-4.105c1.223 0 2.118.481 2.784 1.106l.99-.99C8.875.316 7.644-.316 6.468-.316c-3.037 0-5.492 2.455-5.492 5.492s2.455 5.492 5.492 5.492c1.61 0 2.823-.527 3.78-1.518.987-.987 1.297-2.377 1.297-3.496 0-.348-.032-.683-.088-.99H6.468v.001z" fill="#4285F4"/>
      </svg>
    </div>
  );

  return (
    <div className="min-h-screen bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        
        {/* Left Section - Donation Info */}
        <div className="bg-gray-50 p-8 flex flex-col">
          {/* All Content in One Vertical Line - Moved Right */}
          <div className="flex flex-col items-start max-w-sm ml-52">
            {/* Logo - First Instance */}
            <div className="mb-8">
              <div className="w-8 h-8">
                <div className="relative w-11 h-10">
                  <Image
                    src="/scanner.png"
                    alt="Ceylon Scan Logo"
                    fill
                    className="object-contain"
                    priority
                  />
                </div>
              </div>
            </div>

            {/* Title and Amount */}
            <h1 className="text-gray-500 text-base mb-2">Support Ceylon Scan</h1>
            <div className="text-5xl font-bold text-gray-900 mb-6">LKR{donationAmount.toFixed(2)}</div>
            
            {/* Description */}
            <p className="text-gray-600 text-sm leading-relaxed mb-8">
              CeylonTrace empowers consumers with transparency and 
              promotes Srilankan-made alternatives. Your donation helps 
              us enhance AI technology, expand our database, improve 
              the app, and grow our impact. Every contribution makes a 
              difference!
            </p>

            {/* Change Amount Button */}
            <button 
              onClick={handleChangeAmount}
              className="font-bold bg-gray-200 text-gray-900 px-5 py-3 rounded-md text-1xl hover:bg-gray-300 transition-colors mb-12"
            >
              Change Amount
            </button>

            {/* Large Logo Display - In Same Alignment */}
            <div className="w-74 h-74 bg-white rounded-4xl flex items-center justify-center shadow-sm border border-gray-200">
              <div className="relative w-50 h-50">
                <Image
                  src="/scanner.png"
                  alt="Ceylon Scan Logo"
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Payment Form */}
        <div className="bg-white p-8">
          <form onSubmit={(e) => { e.preventDefault(); handleDonate(); }}>
            
            {/* Email */}
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@example.com"
                className="w-full px-3 py-2 border border-gray-300 text-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>

            {/* Newsletter Signup */}
            <div className="mb-6">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Join our #BuySriLanan Ceylon Scan Newsletter?
              </label>
              <div className="relative">
                <select
                  value={joinNewsletter}
                  onChange={(e) => setJoinNewsletter(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 text-gray-400 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent appearance-none bg-white"
                >
                  <option>Yes, keep me in the loop!</option>
                  <option>No, thank you</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {/* Enhanced Payment Method */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-gray-800 text-sm font-medium flex items-center">
                  <Shield className="w-4 h-4 mr-2 text-green-600" />
                  Payment method
                </h3>
                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={autoFillDemo}
                    className="px-3 py-1 bg-blue-100 text-blue-600 text-xs rounded-md hover:bg-blue-200 transition-colors"
                  >
                    Auto-fill Demo
                  </button>
                  <button
                    type="button"
                    onClick={clearFields}
                    className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-md hover:bg-gray-200 transition-colors"
                  >
                    Clear
                  </button>
                </div>
              </div>
              
              {/* Payment Method Container with Border */}
              <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
                {/* Security Badge */}
                <div className="flex items-center mb-4 text-xs text-green-600">
                  <Lock className="w-3 h-3 mr-1" />
                  <span>Secured with 256-bit SSL encryption</span>
                </div>

                {/* Card Payment */}
                <div className="mb-6">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="card"
                      checked={paymentMethod === 'card'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-black border-gray-300 focus:ring-black mr-4"
                    />
                    <div className="flex items-center">
                      <div className="w-8 h-6 bg-gray-800 rounded-sm mr-3 flex items-center justify-center">
                        <CreditCard className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm text-gray-900 font-medium">Card</span>
                      {isCardValid && (
                        <div className="ml-2 px-2 py-1 bg-green-100 text-green-600 text-xs rounded-full">
                          ✓ Valid
                        </div>
                      )}
                    </div>
                  </label>
                </div>

                {/* Card Information */}
                {paymentMethod === 'card' && (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-2">
                        Card information
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          placeholder="1234 1234 1234 1234"
                          className={`w-full px-4 py-3 border ${
                            cardNumber && !isCardValid ? 'border-red-300' : 'border-gray-300'
                          } bg-white rounded-t-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400`}
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 flex space-x-1">
                          {cardType === 'visa' && <VisaIcon />}
                          {cardType === 'mastercard' && <MastercardIcon />}
                          {cardType === 'amex' && <AmexIcon />}
                          {cardType === 'jcb' && <JcbIcon />}
                          {!cardType && (
                            <>
                              <VisaIcon />
                              <MastercardIcon />
                              <AmexIcon />
                              <JcbIcon />
                            </>
                          )}
                        </div>
                      </div>
                      <div className="flex">
                        <input
                          type="text"
                          value={expiryDate}
                          onChange={handleExpiryChange}
                          placeholder="MM / YY"
                          maxLength={7}
                          className="flex-1 px-4 py-3 border border-gray-300 bg-white border-t-0 border-r-0 rounded-bl-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                        />
                        <div className="relative flex-1">
                          <input
                            type="text"
                            value={cvc}
                            onChange={handleCvcChange}
                            placeholder={cardType === 'amex' ? 'CVVV' : 'CVC'}
                            maxLength={cardType === 'amex' ? 4 : 3}
                            className="w-full px-4 py-3 border border-gray-300 bg-white border-t-0 rounded-br-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400"
                          />
                          <div 
                            className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-help"
                            onMouseEnter={() => setShowCvcTooltip(true)}
                            onMouseLeave={() => setShowCvcTooltip(false)}
                          >
                            <div className="w-5 h-4 border border-gray-400 rounded flex items-center justify-center bg-gray-100">
                              <span className="text-xs text-gray-500 font-medium">?</span>
                            </div>
                            {showCvcTooltip && (
                              <div className="absolute bottom-8 right-0 bg-gray-800 text-white text-xs rounded px-2 py-1 whitespace-nowrap z-10">
                                {cardType === 'amex' ? '4 digits on front' : '3 digits on back'}
                                <div className="absolute top-full right-2 w-0 h-0 border-l-2 border-r-2 border-t-2 border-transparent border-t-gray-800"></div>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                      {cardNumber && !isCardValid && (
                        <p className="text-red-500 text-xs mt-1">Please enter a valid card number</p>
                      )}
                    </div>

                    {/* Cardholder Name */}
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-2">
                        Cardholder name
                      </label>
                      <input
                        type="text"
                        value={cardholderName}
                        onChange={(e) => setCardholderName(e.target.value.toUpperCase())}
                        placeholder="FULL NAME ON CARD"
                        className="w-full px-4 py-3 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 text-gray-900 placeholder-gray-400 uppercase"
                      />
                    </div>

                    {/* Country */}
                    <div>
                      <label className="block text-gray-700 text-sm font-medium mb-2">
                        Country or region
                      </label>
                      <div className="relative">
                        <select
                          value={country}
                          onChange={(e) => setCountry(e.target.value)}
                          className="w-full px-4 py-3 border border-gray-300 bg-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 appearance-none text-gray-900"
                        >
                          <option>Sri Lanka</option>
                          <option>Canada</option>
                          <option>United States</option>
                          <option>United Kingdom</option>
                          <option>Australia</option>
                          <option>Germany</option>
                          <option>France</option>
                          <option>Japan</option>
                        </select>
                        <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none" />
                      </div>
                    </div>
                  </div>
                )}

                {/* Google Pay Option */}
                <div className="mt-6 pt-4 border-t border-gray-200">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="googlepay"
                      checked={paymentMethod === 'googlepay'}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-5 h-5 text-black border-gray-300 focus:ring-black mr-4"
                    />
                    <div className="flex items-center">
                      <GooglePayIcon />
                      <span className="text-sm text-gray-900 font-medium ml-3">Google Pay</span>
                      <div className="ml-2 px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full">
                        Fast & Secure
                      </div>
                    </div>
                  </label>
                </div>
              </div>
            </div>

            {/* Save Information Checkbox */}
            <div className="mb-6">
              <div className="border border-gray-300 rounded-lg p-4 bg-gray-50/50">
                <label className="flex items-start space-x-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={saveInfo}
                    onChange={(e) => setSaveInfo(e.target.checked)}
                    className="mt-1 w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-2 focus:ring-blue-500 focus:ring-offset-0"
                  />
                  <div className="flex-1 text-sm">
                    <div className="font-semibold text-gray-900 mb-1">
                      Save my information for faster checkout
                    </div>
                    <div className="text-gray-600 leading-relaxed">
                      Pay faster on Ceylon Scan and everywhere Link is accepted.
                    </div>
                  </div>
                </label>
              </div>
            </div>

            {/* Donate Button */}
            <button
              type="submit"
              className="w-full bg-red-700 text-white py-3 px-4 rounded-md font-medium hover:bg-red-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
            >
              Donate
            </button>

            {/* Footer */}
            <div className="mt-6 text-center text-xs text-gray-500 space-x-4">
              <span>
                Powered by{' '}
                <a 
                  href="https://stripe.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="font-bold text-gray-700 hover:text-blue-600 hover:underline transition-colors cursor-pointer"
                >
                  stripe
                </a>
              </span>
              <span>|</span>
              <a 
                href="https://stripe.com/legal/consumer" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-gray-700 hover:underline transition-colors cursor-pointer"
              >
                Terms
              </a>
              <span>|</span>
              <a 
                href="https://stripe.com/privacy" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-gray-700 hover:underline transition-colors cursor-pointer"
              >
                Privacy
              </a>
            </div>
          </form>
        </div>
      </div>

      {/* Amount Change Modal */}
      {showAmountModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-semibold mb-4 text-gray-900">Change Donation Amount</h2>
            
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-medium mb-2">
                Enter Amount (LKR)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">LKR</span>
                <input
                  type="number"
                  value={tempAmount}
                  onChange={(e) => setTempAmount(e.target.value)}
                  placeholder="20.25"
                  step="0.01"
                  min="1"
                  className="w-full pl-12 pr-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex space-x-3">
              <button
                onClick={handleCancelAmount}
                className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateAmount}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 transition-colors"
              >
                Update Amount
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DonationPage;