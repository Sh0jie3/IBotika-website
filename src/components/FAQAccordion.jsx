import { useState } from 'react';

export default function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState(0); // First item open

  const faqItems = [
    {
      question: "How long does setup take?",
      answer: [
        "Most dental clinics are fully operational within 1 week. Here's the typical timeline:",
        "Day 1: Free demo and practice assessment",
        "Day 2-3: Data migration and system setup (we handle everything)",
        "Day 4: Staff training (most teams are comfortable within a day)",
        "Day 5: Go live with full support",
        "We handle all technical work, so you don't need any IT expertise."
      ]
    },
    {
      question: "What if my staff isn't tech-savvy?",
      answer: ["Our platform is designed for simplicity with comprehensive training included."]
    },
    {
      question: "Is my patient data secure?",
      answer: ["Yes, we use enterprise-grade encryption and comply with healthcare regulations."]
    },
    {
      question: "Can I cancel anytime? Are there long-term contracts?",
      answer: ["Month-to-month subscriptions with no long-term contracts. Cancel anytime."]
    },
    {
      question: "What kind of support do you provide?",
      answer: ["24/7 email support, phone support during business hours."]
    },
    {
      question: "Do you offer a free trial?",
      answer: ["Yes, 14-day free trial with full access to all features."]
    },
    {
      question: "Can you migrate my existing patient data?",
      answer: ["Yes, we handle data migration from most dental software systems at no extra cost."]
    }
  ];

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <div className="self-stretch flex flex-col justify-start items-center gap-6 md:gap-8">
      {/* Title */}
      <div className="text-center text-gray-700 text-2xl md:text-3xl lg:text-4xl font-semibold font-Work_sans leading-[36px] md:leading-[44px] lg:leading-[50px] px-4">
        Frequently Asked Questions
      </div>
      
      {/* FAQ Items Container */}
      <div className="w-full max-w-[875px] lg:max-w-[1064px] flex flex-col justify-start items-start overflow-hidden space-y-3 md:space-y-4">
        {faqItems.map((item, index) => (
          <div 
            key={index}
            className={`w-full p-4 md:p-5 flex flex-col justify-start items-start gap-4 md:gap-6 ${
              openIndex === index 
                ? 'bg-gray-50 rounded-tl rounded-tr-2xl rounded-bl rounded-br-2xl shadow-[0px_5px_15px_0px_rgba(74,58,255,0.06)] border-l-[4px] md:border-l-[6px] border-blue-400' 
                : 'bg-gray-100 rounded-tl rounded-tr-2xl rounded-bl rounded-br-2xl shadow-[0px_1px_4px_0px_rgba(25,33,61,0.06)] border-l-[6px] md:border-l-8 border-gray-300'
            }`}
          >
            {/* Clickable Question Header */}
            <button
              className="w-full flex justify-start items-center gap-2 md:gap-2.5"
              onClick={() => toggleAccordion(index)}
            >
              <svg 
                width="20" 
                height="20" 
                viewBox="0 0 20 20" 
                fill="none"
                className={`flex-shrink-0 transform transition-transform duration-300 ${
                  openIndex === index ? 'rotate-180' : ''
                }`}
              >
                <path 
                  d="M7 7L10 13L13 7" 
                  stroke={openIndex === index ? '#2F3747' : '#6F6C8F'}
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              
              <span className="text-left text-base md:text-lg font-normal font-Work_sans leading-6 md:leading-7 text-gray-700 hover:text-blue-500 transition-colors">
                {item.question}
              </span>
            </button>

            {/* Answer Section - only shows when open */}
            {openIndex === index && (
              <div className="w-full pl-6 md:pl-8 lg:pl-11 flex justify-center items-center gap-2.5">
                <div className="flex-1">
                  {item.answer.map((line, lineIndex) => (
                    <span key={lineIndex} className="text-zinc-400 text-sm md:text-base font-normal font-Work_sans leading-6 md:leading-7 block">
                      {line}
                      {lineIndex < item.answer.length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}