import React, { useState } from 'react';
import Navbar from './components/Navbar';
import MarketAnalysis from './components/MarketAnalysis';
import ROICalculator from './components/ROICalculator';
import IoTSmartHub from './components/IoTSmartHub';
import GTMFinancing from './components/GTMFinancing';
import ExecutiveProposalModal from './components/ExecutiveProposalModal';
import Footer from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState('market'); // 'market', 'roi', 'iot', 'gtm'
  const [isProposalOpen, setIsProposalOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Top Navbar */}
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenProposal={() => setIsProposalOpen(true)} 
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {activeTab === 'market' && (
          <MarketAnalysis onNavigateToROI={() => setActiveTab('roi')} />
        )}

        {activeTab === 'roi' && (
          <ROICalculator onOpenProposal={() => setIsProposalOpen(true)} />
        )}

        {activeTab === 'iot' && (
          <IoTSmartHub />
        )}

        {activeTab === 'gtm' && (
          <GTMFinancing onOpenProposal={() => setIsProposalOpen(true)} />
        )}
      </main>

      {/* Footer */}
      <Footer onOpenProposal={() => setIsProposalOpen(true)} />

      {/* Executive Proposal / Feasibility Dossier Modal */}
      <ExecutiveProposalModal 
        isOpen={isProposalOpen} 
        onClose={() => setIsProposalOpen(false)} 
      />

    </div>
  );
}
