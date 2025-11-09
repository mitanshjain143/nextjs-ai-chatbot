'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface FlowStep {
  id: number;
  title: string;
  icon: string;
  value: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

const flowSteps: FlowStep[] = [
  {
    id: 1,
    title: 'Field Data Capture',
    icon: '🛰️',
    value: 'Zero Effort Monitoring: Automated data (weather, soil, satellite) is collected without the farmer needing to do anything.',
    color: 'text-sky-700',
    bgColor: 'bg-sky-50',
    borderColor: 'border-sky-300',
  },
  {
    id: 2,
    title: 'AI Diagnosis',
    icon: '🧠',
    value: 'Precision Insight: Our smart system pinpoints the exact problem (pest, disease, water) and the exact location in the field.',
    color: 'text-purple-700',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-300',
  },
  {
    id: 3,
    title: 'Actionable Alert',
    icon: '📱',
    value: 'Cost-Saving Action: The farmer receives a simple, targeted alert (e.g., via SMS) telling them precisely where and what to apply. Saves money on wasteful inputs.',
    color: 'text-emerald-700',
    bgColor: 'bg-emerald-50',
    borderColor: 'border-emerald-300',
  },
  {
    id: 4,
    title: 'Harvesting',
    icon: '🧺',
    value: 'Optimized Timing: Monitoring data helps the farmer pick the best day for harvest, ensuring maximum quality and yield.',
    color: 'text-amber-700',
    bgColor: 'bg-amber-50',
    borderColor: 'border-amber-300',
  },
  {
    id: 5,
    title: 'Quality Assurance',
    icon: '✅',
    value: 'Digital Grading: Produce quality is verified and digitally graded, which guarantees a fairer price later.',
    color: 'text-green-700',
    bgColor: 'bg-green-50',
    borderColor: 'border-green-300',
  },
  {
    id: 6,
    title: 'Direct Listing & Price Setting',
    icon: '🏷️',
    value: 'Full Control: The farmer lists the produce on the platform and sets their own price, bypassing traditional price takers.',
    color: 'text-blue-700',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-300',
  },
  {
    id: 7,
    title: 'Logistics & Delivery',
    icon: '🚚',
    value: 'Zero Hassle Sales: We handle the complex logistics, collection, and delivery to the buyer. The farmer just farms.',
    color: 'text-indigo-700',
    bgColor: 'bg-indigo-50',
    borderColor: 'border-indigo-300',
  },
  {
    id: 8,
    title: 'Instant Payout',
    icon: '💵',
    value: 'Maximized Profit: Farmer receives 90%+ of the final price transferred instantly to their account. Eliminates middlemen & debt cycles.',
    color: 'text-yellow-700',
    bgColor: 'bg-gradient-to-br from-yellow-50 to-amber-100',
    borderColor: 'border-yellow-400',
  },
];

export default function FlowchartPage() {
  const [hoveredStep, setHoveredStep] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-green-900 mb-4">
            🚀 Field-to-Market Profit Cycle
          </h1>
          <p className="text-xl sm:text-2xl text-green-700 font-medium">
            Farmer-Centric Integrated Workflow
          </p>
          <p className="text-lg text-gray-600 mt-4 max-w-3xl mx-auto">
            From monitoring to direct selling — maximize your profit, maintain control, and simplify your farming business
          </p>
        </motion.div>

        {/* Flowchart Steps */}
        <div className="relative">
          {/* Desktop Layout - 2 columns */}
          <div className="hidden lg:grid lg:grid-cols-2 gap-8 lg:gap-12">
            {flowSteps.map((step, index) => (
              <div key={step.id} className="relative">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  onHoverStart={() => setHoveredStep(step.id)}
                  onHoverEnd={() => setHoveredStep(null)}
                  className={`relative p-6 rounded-2xl border-4 ${step.borderColor} ${step.bgColor} shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer transform hover:scale-105`}
                >
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {step.id}
                  </div>

                  {/* Icon */}
                  <div className="text-6xl mb-4 text-center">
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className={`text-2xl font-bold ${step.color} mb-3 text-center`}>
                    {step.title}
                  </h3>

                  {/* Value Proposition */}
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{
                      height: hoveredStep === step.id ? 'auto' : 0,
                      opacity: hoveredStep === step.id ? 1 : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-gray-700 text-base leading-relaxed mt-2">
                      {step.value}
                    </p>
                  </motion.div>

                  {/* Always visible short description */}
                  {hoveredStep !== step.id && (
                    <p className="text-gray-600 text-sm text-center italic">
                      Hover to see benefits
                    </p>
                  )}
                </motion.div>

                {/* Arrow connector */}
                {index < flowSteps.length - 1 && (
                  <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 z-10">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="text-4xl text-green-600"
                    >
                      ↓
                    </motion.div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile/Tablet Layout - Single column */}
          <div className="lg:hidden space-y-8">
            {flowSteps.map((step, index) => (
              <div key={step.id} className="relative">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`relative p-6 rounded-2xl border-4 ${step.borderColor} ${step.bgColor} shadow-lg`}
                >
                  {/* Step Number Badge */}
                  <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-green-600 to-emerald-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
                    {step.id}
                  </div>

                  {/* Icon */}
                  <div className="text-5xl mb-3 text-center">
                    {step.icon}
                  </div>

                  {/* Title */}
                  <h3 className={`text-xl font-bold ${step.color} mb-3 text-center`}>
                    {step.title}
                  </h3>

                  {/* Value Proposition - Always visible on mobile */}
                  <p className="text-gray-700 text-sm leading-relaxed">
                    {step.value}
                  </p>
                </motion.div>

                {/* Arrow connector */}
                {index < flowSteps.length - 1 && (
                  <div className="flex justify-center my-4">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: index * 0.1 + 0.3 }}
                      className="text-4xl text-green-600"
                    >
                      ↓
                    </motion.div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-16 text-center"
        >
          <div className="bg-gradient-to-r from-green-600 to-emerald-600 rounded-3xl p-8 shadow-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              🌾 Your Farm, Your Profit, Your Control
            </h2>
            <p className="text-xl text-green-50 mb-6">
              Join thousands of farmers who have increased their income by 40%+ with our integrated platform
            </p>
            <button className="bg-white text-green-700 font-bold text-lg px-8 py-4 rounded-full hover:bg-green-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105">
              Get Started Today →
            </button>
          </div>
        </motion.div>

        {/* Key Benefits Summary */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">📈</div>
            <h3 className="text-xl font-bold text-green-800 mb-2">90%+ Revenue</h3>
            <p className="text-gray-600">Keep most of your earnings, not middlemen</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">⚡</div>
            <h3 className="text-xl font-bold text-blue-800 mb-2">Zero Hassle</h3>
            <p className="text-gray-600">We handle logistics, you focus on farming</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg text-center">
            <div className="text-4xl mb-3">🎯</div>
            <h3 className="text-xl font-bold text-purple-800 mb-2">Smart Insights</h3>
            <p className="text-gray-600">AI-powered monitoring saves time & money</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
