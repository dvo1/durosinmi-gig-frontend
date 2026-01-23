const Wallet: React.FC = () => {
  return (
    <div>
      <h1 className="text-3xl font-semibold font-secondary text-text-dark mb-2">
        Wallet
      </h1>
      <p className="text-text-muted text-sm">
        Check your wallet balance here and transactions
      </p>

     
      <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-6">
    
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6">
            <p className="text-sm text-text-muted mb-2">Available Balance</p>
            <h2 className="text-4xl font-bold text-text-dark">N234,000,000</h2>
          </div>
        </div>

 
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6">
            <p className="text-sm text-text-muted">Card Section Placeholder</p>
          </div>
        </div>

  
        <div className="space-y-6">
          <div className="bg-white rounded-2xl p-6">
            <p className="text-sm text-text-muted">Transactions Placeholder</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Wallet;
