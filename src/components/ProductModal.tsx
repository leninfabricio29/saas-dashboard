import React from 'react';
import { X } from 'lucide-react';

interface ProductData {
  _id: string;
  sku: string;
  name?: string;
  description?: string;
  barcode?: string;
  status?: string;
  pricing?: {
    cost?: number;
    price?: number;
    taxRate?: number;
    currency?: string;
  };
  stock?: {
    quantity?: number;
    minStock?: number;
    unit?: string;
  };
  tags?: string[];
  metadata?: {
    category?: string;
    brand?: string;
    weight?: number;
    dimensions?: {
      width?: number;
      height?: number;
      depth?: number;
    };
    [key: string]: any;
  };
  images?: string[];
  profit?: number;
  profitMargin?: number;
  createdAt?: string;
  updatedAt?: string;
  createdBy?: string;
  [key: string]: any;
}

interface ProductModalProps {
  product: ProductData | null;
  onClose: () => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({ product, onClose }) => {
  if (!product) return null;

  const formatCurrency = (value?: number) => {
    if (value === undefined || value === null) return 'N/A';
    return `$${value.toFixed(2)}`;
  };

  const formatDate = (dateString?: string) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStockStatus = () => {
    const quantity = product.stock?.quantity || 0;
    const minStock = product.stock?.minStock || 0;

    if (quantity === 0) return { label: 'Sin Stock', color: 'bg-red-500' };
    if (quantity <= minStock) return { label: 'Stock Bajo', color: 'bg-yellow-500' };
    return { label: 'En Stock', color: 'bg-green-500' };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6 flex justify-between items-start">
          <div className="flex-1">
            <h2 className="text-2xl font-bold mb-2">{product.name || 'Producto sin nombre'}</h2>
            <div className="flex gap-3 text-sm">
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded">SKU: {product.sku}</span>
              {product.barcode && (
                <span className="bg-white bg-opacity-20 px-3 py-1 rounded">
                  Código: {product.barcode}
                </span>
              )}
              <span className={`${stockStatus.color} px-3 py-1 rounded font-semibold`}>
                {stockStatus.label}
              </span>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[calc(90vh-120px)]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Información General */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                Información General
              </h3>
              
              <div>
                <label className="text-sm font-medium text-gray-600">Descripción</label>
                <p className="text-gray-900 mt-1">
                  {product.description || 'Sin descripción'}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">Estado</label>
                  <p className="text-gray-900 mt-1 capitalize">
                    <span className={`inline-block px-3 py-1 rounded-full text-sm ${
                      product.status === 'active' 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-gray-100 text-gray-800'
                    }`}>
                      {product.status || 'N/A'}
                    </span>
                  </p>
                </div>

                {product.metadata?.brand && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Marca</label>
                    <p className="text-gray-900 mt-1">{product.metadata.brand}</p>
                  </div>
                )}
              </div>

              {product.tags && product.tags.length > 0 && (
                <div>
                  <label className="text-sm font-medium text-gray-600">Etiquetas</label>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {product.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Precios y Rentabilidad */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                Precios y Rentabilidad
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded">
                  <label className="text-sm font-medium text-gray-600">Costo</label>
                  <p className="text-xl font-bold text-gray-900 mt-1">
                    {formatCurrency(product.pricing?.cost)}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded">
                  <label className="text-sm font-medium text-gray-600">Precio de Venta</label>
                  <p className="text-xl font-bold text-green-600 mt-1">
                    {formatCurrency(product.pricing?.price)}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded">
                  <label className="text-sm font-medium text-gray-600">Ganancia</label>
                  <p className="text-xl font-bold text-blue-600 mt-1">
                    {formatCurrency(product.profit)}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded">
                  <label className="text-sm font-medium text-gray-600">Margen</label>
                  <p className="text-xl font-bold text-purple-600 mt-1">
                    {product.profitMargin ? `${product.profitMargin.toFixed(2)}%` : 'N/A'}
                  </p>
                </div>
              </div>

              {product.pricing?.taxRate !== undefined && (
                <div>
                  <label className="text-sm font-medium text-gray-600">Tasa de Impuesto</label>
                  <p className="text-gray-900 mt-1">
                    {(product.pricing.taxRate * 100).toFixed(2)}%
                  </p>
                </div>
              )}
            </div>

            {/* Inventario */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                Inventario
              </h3>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 p-3 rounded">
                  <label className="text-sm font-medium text-gray-600">Cantidad</label>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {product.stock?.quantity || 0}
                    {product.stock?.unit && (
                      <span className="text-sm font-normal text-gray-600 ml-2">
                        {product.stock.unit}
                      </span>
                    )}
                  </p>
                </div>

                <div className="bg-gray-50 p-3 rounded">
                  <label className="text-sm font-medium text-gray-600">Stock Mínimo</label>
                  <p className="text-2xl font-bold text-gray-900 mt-1">
                    {product.stock?.minStock || 0}
                  </p>
                </div>
              </div>

              {/* Barra de progreso de stock */}
              <div>
                <label className="text-sm font-medium text-gray-600">Nivel de Stock</label>
                <div className="w-full bg-gray-200 rounded-full h-3 mt-2">
                  <div
                    className={`h-3 rounded-full transition-all ${
                      (product.stock?.quantity || 0) > (product.stock?.minStock || 0)
                        ? 'bg-green-500'
                        : 'bg-yellow-500'
                    }`}
                    style={{
                      width: `${Math.min(
                        ((product.stock?.quantity || 0) / ((product.stock?.minStock || 10) * 3)) * 100,
                        100
                      )}%`
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Dimensiones y Peso */}
            {(product.metadata?.dimensions || product.metadata?.weight) && (
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                  Dimensiones y Peso
                </h3>

                {product.metadata?.weight && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Peso</label>
                    <p className="text-gray-900 mt-1">{product.metadata.weight} kg</p>
                  </div>
                )}

                {product.metadata?.dimensions && (
                  <div>
                    <label className="text-sm font-medium text-gray-600">Dimensiones</label>
                    <p className="text-gray-900 mt-1">
                      {product.metadata.dimensions.width || 0} x{' '}
                      {product.metadata.dimensions.height || 0} x{' '}
                      {product.metadata.dimensions.depth || 0} cm
                    </p>
                  </div>
                )}
              </div>
            )}

            {/* Fechas */}
            <div className="space-y-4 md:col-span-2">
              <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">
                Información del Sistema
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-600">ID</label>
                  <p className="text-gray-900 mt-1 text-xs font-mono">{product._id}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Creado</label>
                  <p className="text-gray-900 mt-1 text-sm">{formatDate(product.createdAt)}</p>
                </div>

                <div>
                  <label className="text-sm font-medium text-gray-600">Actualizado</label>
                  <p className="text-gray-900 mt-1 text-sm">{formatDate(product.updatedAt)}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-gray-50 px-6 py-4 flex justify-end gap-3 border-t">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors font-medium"
          >
            Cerrar
          </button>
          <button
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            onClick={() => console.log('Editar producto:', product)}
          >
            Editar Producto
          </button>
        </div>
      </div>
    </div>
  );
};