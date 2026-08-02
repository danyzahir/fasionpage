import React, { useState } from 'react';
import type { CartItem, PageView } from '../../types';
import { 
  X, 
  CheckCircle2, 
  CreditCard, 
  ShieldCheck, 
  ArrowLeft,
  ChevronRight
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onClearCart: () => void;
  setActivePage: (page: PageView) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onClearCart,
  setActivePage
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3>(1); // 1: Shipping, 2: Payment, 3: Success
  const [formData, setFormData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john.doe@example.com',
    phone: '+1 (555) 234-5678',
    address: '742 Evergreen Terrace',
    city: 'Springfield',
    zip: '97477',
    country: 'United States',
    paymentMethod: 'credit-card',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '888'
  });

  const [orderNumber, setOrderNumber] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = subtotal >= 99 ? 0 : 15;
  const total = subtotal + shippingFee;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleContinueToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setStep(2);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    const randomOrder = 'PM-' + Math.floor(100000 + Math.random() * 900000);
    setOrderNumber(randomOrder);
    setStep(3);
    onClearCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in">
      <div className="bg-white rounded-3xl max-w-4xl w-full p-6 md:p-10 relative shadow-2xl border border-slate-100 max-h-[92vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 rounded-full hover:bg-slate-100 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Step 3: Success View */}
        {step === 3 ? (
          <div className="text-center py-10 space-y-6 animate-fade-in max-w-lg mx-auto">
            <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-12 h-12" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-3xl font-extrabold font-serif text-slate-900">Thank You for Your Order!</h2>
              <p className="text-slate-500 text-sm">
                Your order has been confirmed and is now being processed. We have sent a copy of your receipt to <strong className="text-slate-800">{formData.email}</strong>.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-left space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-medium">Order Number:</span>
                <span className="font-mono font-bold text-slate-900">{orderNumber}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-medium">Shipping Address:</span>
                <span className="font-semibold text-slate-800">{formData.address}, {formData.city}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-medium">Payment Status:</span>
                <span className="font-bold text-emerald-600">Paid (${total.toFixed(2)})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-medium">Estimated Delivery:</span>
                <span className="font-semibold text-slate-800">3 - 5 Business Days</span>
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                setActivePage('home');
              }}
              className="w-full bg-[#0275d8] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-sky-700 transition-colors shadow-md"
            >
              Return to Store Homepage
            </button>
          </div>
        ) : (
          /* Step 1 & 2 Form */
          <div className="space-y-8">
            
            {/* Header & Steps Breadcrumb */}
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold font-serif text-slate-900 text-left">
                PressMart Express Checkout
              </h2>

              <div className="flex items-center gap-4 text-xs font-semibold border-b border-slate-100 pb-4">
                <div className={`flex items-center gap-2 ${step === 1 ? 'text-[#0275d8]' : 'text-slate-400'}`}>
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-[#0275d8] flex items-center justify-center font-bold">1</span>
                  <span>Shipping Details</span>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-300" />
                <div className={`flex items-center gap-2 ${step === 2 ? 'text-[#0275d8]' : 'text-slate-400'}`}>
                  <span className="w-6 h-6 rounded-full bg-sky-100 text-[#0275d8] flex items-center justify-center font-bold">2</span>
                  <span>Payment & Review</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Form Input Area (7 cols) */}
              <div className="lg:col-span-7 space-y-6 text-left">
                
                {step === 1 ? (
                  /* Step 1: Shipping Address */
                  <form onSubmit={handleContinueToPayment} className="space-y-4">
                    <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Shipping Address</h3>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">First Name</label>
                        <input
                          type="text"
                          name="firstName"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">Last Name</label>
                        <input
                          type="text"
                          name="lastName"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                          required
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">Email</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">Phone</label>
                        <input
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-slate-700 block mb-1">Street Address</label>
                      <input
                        type="text"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                        required
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">City</label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                          required
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-slate-700 block mb-1">ZIP / Postal Code</label>
                        <input
                          type="text"
                          name="zip"
                          value={formData.zip}
                          onChange={handleInputChange}
                          className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs font-medium"
                          required
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#0275d8] text-white py-3 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-sky-700 transition-colors shadow-md mt-4"
                    >
                      Continue to Payment
                    </button>
                  </form>
                ) : (
                  /* Step 2: Payment Method */
                  <form onSubmit={handlePlaceOrder} className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider">Payment Options</h3>
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="text-xs font-semibold text-[#0275d8] flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3.5 h-3.5" /> Back to Shipping
                      </button>
                    </div>

                    <div className="space-y-2">
                      <label className="flex items-center justify-between p-3.5 border rounded-xl cursor-pointer bg-sky-50/50 border-[#0275d8]">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="credit-card"
                            checked={formData.paymentMethod === 'credit-card'}
                            onChange={handleInputChange}
                            className="accent-[#0275d8]"
                          />
                          <CreditCard className="w-5 h-5 text-[#0275d8]" />
                          <span className="text-xs font-bold text-slate-900">Credit / Debit Card</span>
                        </div>
                        <span className="text-[10px] text-slate-500">Visa, MC, Amex</span>
                      </label>

                      <label className="flex items-center justify-between p-3.5 border rounded-xl cursor-pointer border-slate-200 hover:bg-slate-50">
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value="paypal"
                            checked={formData.paymentMethod === 'paypal'}
                            onChange={handleInputChange}
                            className="accent-[#0275d8]"
                          />
                          <span className="text-xs font-bold text-slate-900">PayPal Express</span>
                        </div>
                      </label>
                    </div>

                    {formData.paymentMethod === 'credit-card' && (
                      <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
                        <div>
                          <label className="text-[11px] font-semibold text-slate-600 block mb-1">Card Number</label>
                          <input
                            type="text"
                            name="cardNumber"
                            value={formData.cardNumber}
                            onChange={handleInputChange}
                            className="w-full p-2 bg-white border border-slate-200 rounded text-xs font-mono"
                            required
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="text-[11px] font-semibold text-slate-600 block mb-1">Expiry Date</label>
                            <input
                              type="text"
                              name="cardExpiry"
                              value={formData.cardExpiry}
                              onChange={handleInputChange}
                              className="w-full p-2 bg-white border border-slate-200 rounded text-xs font-mono"
                              required
                            />
                          </div>
                          <div>
                            <label className="text-[11px] font-semibold text-slate-600 block mb-1">CVC Code</label>
                            <input
                              type="text"
                              name="cardCvc"
                              value={formData.cardCvc}
                              onChange={handleInputChange}
                              className="w-full p-2 bg-white border border-slate-200 rounded text-xs font-mono"
                              required
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    <button
                      type="submit"
                      className="w-full bg-[#0275d8] text-white py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider hover:bg-sky-700 transition-colors shadow-lg mt-4"
                    >
                      Complete Order (${total.toFixed(2)})
                    </button>
                  </form>
                )}

              </div>

              {/* Order Summary Sidebar (5 cols) */}
              <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-4 text-left">
                <h3 className="font-bold text-slate-900 text-sm uppercase tracking-wider border-b border-slate-200 pb-3">
                  Order Summary ({cartItems.length} items)
                </h3>

                <div className="space-y-3 max-h-60 overflow-y-auto">
                  {cartItems.map((item) => (
                    <div key={item.product.id} className="flex items-center gap-3 text-xs">
                      <img src={item.product.image} alt={item.product.name} className="w-12 h-12 rounded-lg object-cover bg-white" />
                      <div className="flex-1">
                        <h4 className="font-bold text-slate-800 line-clamp-1">{item.product.name}</h4>
                        <span className="text-slate-500">Qty: {item.quantity}</span>
                      </div>
                      <span className="font-extrabold text-slate-900">${(item.product.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="space-y-2 text-xs border-t border-slate-200 pt-3">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span className="font-semibold text-slate-900">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>Shipping</span>
                    <span>{shippingFee === 0 ? <strong className="text-emerald-600">FREE</strong> : `$${shippingFee.toFixed(2)}`}</span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-slate-900 border-t border-slate-200 pt-2">
                    <span>Total Amount</span>
                    <span className="text-[#0275d8]">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-[11px] text-slate-500 pt-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Backed by PressMart 30-Day Money Back Guarantee</span>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
