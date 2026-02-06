import React from 'react';
import { ThemeProvider } from './providers/ThemeProvider.tsx';
import { Layout } from './components/Layout.tsx';
import { useTheme } from './providers/ThemeProvider.tsx';

const AppContent: React.FC = () => {
  const { currentTheme } = useTheme();

  return (
    <Layout>
      <div className="space-y-6">
        <div 
          className="rounded-xl shadow-lg p-6 transition-colors"
          style={{ 
            backgroundColor: currentTheme.colors.cardBg,
            border: `1px solid ${currentTheme.colors.border}`
          }}
        >
          <h1 
            className="text-3xl font-bold mb-4"
            style={{ color: currentTheme.colors.textTitle }}
          >
            Bienvenido al Dashboard
          </h1>
          <p 
            style={{ color: currentTheme.colors.textSecondary }}
          >
            Este es un ejemplo de layout con tema dinámico usando Tailwind CSS y React.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {['Estadísticas', 'Usuarios Activos', 'Ventas'].map((card, index) => (
            <div
              key={index}
              className="rounded-xl shadow-lg p-6 transition-all duration-200"
              style={{ 
                backgroundColor: currentTheme.colors.cardBg,
                border: `1px solid ${currentTheme.colors.border}`,
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = currentTheme.colors.cardHover;
                e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.1)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = currentTheme.colors.cardBg;
                e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
              }}
            >
              <h3 
                className="font-semibold text-lg mb-2"
                style={{ color: currentTheme.colors.primary }}
              >
                {card}
              </h3>
              <p 
                className="text-3xl font-bold"
                style={{ color: currentTheme.colors.textTitle }}
              >
                1,234
              </p>
              <p 
                className="text-sm mt-2"
                style={{ color: currentTheme.colors.textSecondary }}
              >
                Cambio +12% este mes
              </p>
            </div>
          ))}
        </div>

        <div 
          className="rounded-xl shadow-lg p-6 transition-colors"
          style={{
            backgroundColor: currentTheme.colors.cardBg,
            border: `2px solid ${currentTheme.colors.primary}`,
          }}
        >
          <h2 
            className="text-2xl font-bold mb-4"
            style={{ color: currentTheme.colors.primary }}
          >
            Resumen Rápido
          </h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p 
                className="text-sm"
                style={{ color: currentTheme.colors.textSecondary }}
              >
                Total Ventas
              </p>
              <p 
                className="text-2xl font-bold mt-1"
                style={{ color: currentTheme.colors.success }}
              >
                $12,345
              </p>
            </div>
            <div>
              <p 
                className="text-sm"
                style={{ color: currentTheme.colors.textSecondary }}
              >
                Pedidos
              </p>
              <p 
                className="text-2xl font-bold mt-1"
                style={{ color: currentTheme.colors.primary }}
              >
                42
              </p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <AppContent />
    </ThemeProvider>
  );
}

export default App;