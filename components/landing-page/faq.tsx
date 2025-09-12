"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

const faqs = [
  {
    id: 1,
    question: "What can I expect when we work together?",
    answer:
      "We start with a discovery call to understand your business goals and challenges. Then I'll provide a customized SEO strategy with timeline and investment details. Once approved, we begin implementation with regular progress updates.",
  },
  {
    id: 2,
    question: "How long does it take to see SEO results?",
    answer:
      "SEO is a long-term strategy. While some improvements may be visible within 2-3 months, significant results typically take 4-6 months. The timeline varies based on your website's current state and competition in your industry.",
  },
  {
    id: 3,
    question: "What makes your SEO approach different?",
    answer:
      "I believe the best content is born from sharp research and empathy for the audience. My approach combines technical SEO expertise with a deep understanding of your target audience to create strategies that truly work.",
  },
  {
    id: 4,
    question: "How much does SEO service cost?",
    answer:
      "Investment varies based on your specific needs and goals. Simple SEO audits start around $1,500, while comprehensive monthly SEO packages range from $2,500 to $5,000. I provide detailed quotes after our discovery process.",
  },
  {
    id: 5,
    question: "Do you work with clients outside your local area?",
    answer:
      "Yes, I work with clients worldwide through virtual meetings and communication tools. Location is never a barrier to delivering excellent SEO results.",
  },
  {
    id: 6,
    question: "What industries do you specialize in?",
    answer:
      "I work across various industries but specialize in digital marketing, e-commerce, SaaS, and professional services. My approach is adaptable to any business that wants to improve their online visibility.",
  },
]

export default function Faq() {
  const [openItem, setOpenItem] = useState<number | null>(null)

  const toggleItem = (id: number) => {
    setOpenItem(openItem === id ? null : id)
  }

  return (
    <section id="faq" className="my-20">
      <div className="card p-8 md:p-10 shadow-lg">
        <h2 className="text-black dark:text-white mb-6 text-3xl md:text-4xl lg:text-5xl font-medium leading-tight">
          Frequently Asked
          <span className="block text-[#f47121] dark:text-[#f47121]">Questions</span>
        </h2>
        <p className="mb-8 max-w-2xl text-gray-700 dark:text-gray-300">
          Have questions about my SEO services? Find answers to the most common questions and learn how I can
          help improve your online visibility and grow your business.
        </p>

        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.id} className="border-b pb-4 border-gray-300 dark:border-gray-700">
              <button
                onClick={() => toggleItem(faq.id)}
                className="flex justify-between items-center w-full text-left py-2 font-medium text-black dark:text-white hover:text-[#f47121] dark:hover:text-[#f47121] transition-colors"
                aria-expanded={openItem === faq.id}
                aria-controls={`faq-answer-${faq.id}`}
              >
                <span className="font-medium">{faq.question}</span>
                <ChevronDown
                  className={`w-5 h-5 transition-transform ${openItem === faq.id ? "rotate-180 text-[#f47121]" : ""}`}
                />
              </button>
              {openItem === faq.id && (
                <div id={`faq-answer-${faq.id}`} className="mt-2 text-gray-700 dark:text-gray-300">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
