import React from 'react';
import { Truck, ShieldCheck, RefreshCw, Headset } from 'lucide-react';

export const ValueProps: React.FC = () => {
  const items = [
    {
      icon: <Truck className="w-8 h-8 text-[#0275d8]" />,
      title: 'Free Shipping',
      description: 'On All Orders Over $99'
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-[#0275d8]" />,
      title: 'Secure Payment',
      description: 'We ensure secure payment'
    },
    {
      icon: <RefreshCw className="w-8 h-8 text-[#0275d8]" />,
      title: '100% Money Back',
      description: '30 Days Return Policy'
    },
    {
      icon: <Headset className="w-8 h-8 text-[#0275d8]" />,
      title: 'Online Support',
      description: '24/7 Dedicated Support'
    }
  ];

  return (
    <section className="py-10 bg-white border-b border-slate-100">
      <div className="container">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item, index) => (
            <div key={index} className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="shrink-0 p-3 bg-sky-50 rounded-xl">
                {item.icon}
              </div>
              <div>
                <h4 className="font-bold text-slate-900 text-sm mb-0.5">{item.title}</h4>
                <p className="text-slate-500 text-xs">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
