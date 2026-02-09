import React from 'react';
import { Layout } from '../../../components/Layout';

const Dashboard: React.FC = () => {
  return (
    <Layout>
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        </div>
        
        {/* Main content area */}
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600">Bienvenido al dashboard</p>
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
