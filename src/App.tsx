import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { MainLayout } from './components/layout/MainLayout';
import { BootSequence } from './components/features/BootSequence';

// Pages
import HomeView from './pages/HomeView';
import ExplorerView from './pages/ExplorerView';
import SubnetsHub from './pages/SubnetsHub';
import SubnetView from './pages/SubnetView';
import SubnetNodesView from './pages/SubnetNodesView';
import SubnetRegistrationView from './pages/SubnetRegistrationView';
import SubnetDistributionView from './pages/SubnetDistributionView';
import SubnetWeightsView from './pages/SubnetWeightsView';
import ValidatorsView from './pages/ValidatorsView';
import ValidatorDetailView from './pages/ValidatorDetailView';
import AccountView from './pages/AccountView';
import AccountHistoryView from './pages/AccountHistoryView';
import TransactionDetailsView from './pages/TransactionDetailsView';
import BlockDetailsView from './pages/BlockDetailsView';
import ContractDetailsView from './pages/ContractDetailsView';
import AllTransactionsView from './pages/AllTransactionsView';
import AllBlocksView from './pages/AllBlocksView';
import GovernanceView from './pages/GovernanceView';
import ProposalDetailsView from './pages/ProposalDetailsView';
import CreateProposalView from './pages/CreateProposalView';
import TokenomicsView from './pages/TokenomicsView';

const AppContent: React.FC = () => {
  const [isBooting, setIsBooting] = useState(true);
  const [walletAddress, setWalletAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [notifications, setNotifications] = useState<Array<{ id: number, message: string, type: 'success' | 'info' | 'error' }>>([]);

  const addNotification = (message: string, type: 'success' | 'info' | 'error' = 'info') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  const handleConnectWallet = () => {
    if (walletAddress) {
      setWalletAddress(null);
      addNotification('Wallet Disconnected', 'info');
    } else {
      setIsConnecting(true);
      setTimeout(() => {
        setWalletAddress('5Hh9...2kL');
        setIsConnecting(false);
        addNotification('Wallet Connected Successfully', 'success');
      }, 1500);
    }
  };

  if (isBooting) {
    return <BootSequence onComplete={() => setIsBooting(false)} />;
  }

  return (
    <Routes>
      <Route element={
        <MainLayout
          walletAddress={walletAddress}
          isConnecting={isConnecting}
          onConnectWallet={handleConnectWallet}
          notifications={notifications}
          onCloseNotification={(id) => setNotifications(prev => prev.filter(n => n.id !== id))}
        />
      }>
        <Route path="/" element={
          <HomeView
            onViewChange={() => { }} // Legacy prop
            onSelectTransaction={() => { }}
            onSelectAccount={() => { }}
            onSelectBlock={() => { }}
          />
        } />
        <Route path="/explorer" element={<ExplorerView />} />
        <Route path="/explorer/tx/:hash" element={<TransactionDetailsView />} />
        <Route path="/explorer/block/:height" element={<BlockDetailsView />} />
        <Route path="/explorer/contract/:address" element={<ContractDetailsView />} />
        <Route path="/explorer/transactions" element={<AllTransactionsView />} />
        <Route path="/explorer/blocks" element={<AllBlocksView />} />

        <Route path="/subnets" element={<SubnetsHub onSelect={() => { }} />} />
        <Route path="/subnets/:id" element={<SubnetView />} />
        <Route path="/subnets/:id/nodes" element={<SubnetNodesView />} />
        <Route path="/subnets/:id/registration" element={<SubnetRegistrationView />} />
        <Route path="/subnets/:id/distribution" element={<SubnetDistributionView />} />
        <Route path="/subnets/:id/weights" element={<SubnetWeightsView />} />

        <Route path="/validators" element={<ValidatorsView />} />
        <Route path="/validators/:id" element={<ValidatorDetailView />} />

        <Route path="/account/:id" element={<AccountView />} />
        <Route path="/account/:id/history" element={<AccountHistoryView />} />

        <Route path="/governance" element={<GovernanceView />} />
        <Route path="/governance/create" element={<CreateProposalView />} />
        <Route path="/governance/proposal/:id" element={<ProposalDetailsView />} />

        <Route path="/tokenomics" element={<TokenomicsView />} />
      </Route>
    </Routes>
  );
};

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
};

export default App;
