import React from 'react';
import { Layout } from '../../../components/Layout';

const StatisticsPage: React.FC = () => {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold text-gray-900">Estadísticas</h1>
        </div>
        
        <div className="bg-white rounded-lg shadow p-6">
          <p className="text-gray-600">Contenido de Estadísticas</p>
        </div>
      </div>
    </Layout>
  );
};

export default StatisticsPage;
