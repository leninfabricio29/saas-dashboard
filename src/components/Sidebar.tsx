import React, { useState } from 'react';
import { useTheme } from '../providers/ThemeProvider.tsx';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  DollarSign, 
  BarChart3, 
  Settings,
  ShoppingCart,
  ClipboardList,
  TrendingUp,
  UserCog,
  ChevronLeft,
  ChevronRight,
  Palette
} from 'lucide-react';

interface MenuItem {
  id: number;
  label: string;
  icon: React.ReactNode;
  badge?: number;
  section?: 'main' | 'reports' | 'settings';
}

interface SidebarProps {
  onNavigate?: (itemId: number) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ onNavigate }) => {
  const { currentTheme } = useTheme();
  const [activeItem, setActiveItem] = useState<number>(1);
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);

  const menuItems: MenuItem[] = [
    { id: 1, label: 'Dashboard', icon: <LayoutDashboard size={20} />, section: 'main' },
    { id: 2, label: 'Punto de Venta', icon: <ShoppingCart size={20} />, section: 'main', badge: 3 },
    { id: 3, label: 'Productos', icon: <Package size={20} />, section: 'main' },
    { id: 4, label: 'Inventario', icon: <ClipboardList size={20} />, section: 'main' },
    { id: 5, label: 'Clientes', icon: <Users size={20} />, section: 'main' },
    { id: 6, label: 'Ventas', icon: <DollarSign size={20} />, section: 'reports' },
    { id: 7, label: 'Reportes', icon: <BarChart3 size={20} />, section: 'reports' },
    { id: 8, label: 'Estadísticas', icon: <TrendingUp size={20} />, section: 'reports' },
    { id: 9, label: 'Configuración', icon: <Settings size={20} />, section: 'settings' },
    { id: 10, label: 'Usuarios', icon: <UserCog size={20} />, section: 'settings' },
  ];

  const handleItemClick = (itemId: number) => {
    setActiveItem(itemId);
    onNavigate?.(itemId);
  };

  const getSectionTitle = (section: string) => {
    const titles = {
      main: 'Principal',
      reports: 'Reportes',
      settings: 'Sistema'
    };
    return titles[section as keyof typeof titles];
  };

  const groupedItems = menuItems.reduce((acc, item) => {
    const section = item.section || 'main';
    if (!acc[section]) acc[section] = [];
    acc[section].push(item);
    return acc;
  }, {} as Record<string, MenuItem[]>);

  return (
    <aside
      className="fixed left-0 top-16 h-[calc(100vh-4rem)] border-r shadow-lg transition-all duration-300 overflow-hidden flex flex-col"
      style={{
        width: isCollapsed ? '80px' : '280px',
        backgroundColor: currentTheme.colors.surface,
        borderColor: currentTheme.colors.border,
      }}
    >
      {/* Header con botón de colapsar */}
     

      {/* Menu items con scroll */}
      <div className="flex-1 overflow-y-auto overflow-x-hidden py-4">
        {Object.entries(groupedItems).map(([section, items]) => (
          <div key={section} className="mb-6">
            {!isCollapsed && (
              <h3 
                className="px-4 mb-2 text-xs font-semibold uppercase tracking-wider transition-colors"
                style={{ color: currentTheme.colors.textSecondary }}
              >
                {getSectionTitle(section)}
              </h3>
            )}
            {isCollapsed && (
              <div 
                className="h-px mx-4 mb-2"
                style={{ backgroundColor: currentTheme.colors.border }}
              />
            )}
            
            <nav className="space-y-1 px-3">
              {items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-all duration-200 relative group"
                  style={{
                    backgroundColor: activeItem === item.id 
                      ? currentTheme.colors.primary + '20'
                      : 'transparent',
                    color: activeItem === item.id 
                      ? currentTheme.colors.primary 
                      : currentTheme.colors.text,
                    fontWeight: activeItem === item.id ? '600' : '400',
                  }}
                  onMouseEnter={(e) => {
                    if (activeItem !== item.id) {
                      e.currentTarget.style.backgroundColor = currentTheme.colors.hover;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (activeItem !== item.id) {
                      e.currentTarget.style.backgroundColor = 'transparent';
                    }
                  }}
                  title={isCollapsed ? item.label : undefined}
                >
                  {/* Indicador activo */}
                  {activeItem === item.id && (
                    <div
                      className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full transition-all"
                      style={{ backgroundColor: currentTheme.colors.primary }}
                    />
                  )}
                  
                  {/* Icono */}
                  <span className={`shrink-0 ${isCollapsed ? 'mx-auto' : ''}`}>
                    {item.icon}
                  </span>
                  
                  {/* Label y Badge */}
                  {!isCollapsed && (
                    <>
                      <span className="flex-1 text-left whitespace-nowrap overflow-hidden text-ellipsis">
                        {item.label}
                      </span>
                      {item.badge && item.badge > 0 && (
                        <span
                          className="px-2 py-0.5 rounded-full text-xs font-semibold"
                          style={{
                            backgroundColor: currentTheme.colors.primary,
                            color: '#ffffff',
                          }}
                        >
                          {item.badge}
                        </span>
                      )}
                    </>
                  )}

                  {/* Tooltip para modo colapsado */}
                  {isCollapsed && item.badge && item.badge > 0 && (
                    <div
                      className="absolute -top-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor: currentTheme.colors.primary,
                        color: '#ffffff',
                      }}
                    >
                      {item.badge}
                    </div>
                  )}
                </button>
              ))}
            </nav>
          </div>
        ))}
      </div>

      {/* Footer - Info del tema */}
      {!isCollapsed && (
        <div
          className="p-4 m-4 rounded-lg transition-colors shrink-0"
          style={{
            backgroundColor: currentTheme.colors.cardBg,
            border: `1px solid ${currentTheme.colors.border}`,
          }}
        >
         
         
        </div>
      )}

      {/* Footer colapsado - Solo iconos de colores */}
      {isCollapsed && (
        <div className="p-3 flex flex-col items-center gap-2 shrink-0">
          {[currentTheme.colors.primary, currentTheme.colors.secondary].map((color, idx) => (
            <div
              key={idx}
              className="h-8 w-8 rounded-lg shadow-sm"
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      )}
    </aside>
  );
};