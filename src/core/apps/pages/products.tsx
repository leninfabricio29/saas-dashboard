import React, { useState, useEffect } from 'react';
import { Layout } from '../../../components/Layout';
import { Table as TableComponent, type Column } from '../../../components/Table';
import { ProductModal } from '../../../components/ProductModal';
import { productService } from '../../services/product-service';
import { Eye, DollarSign, Package, TrendingUp } from 'lucide-react';

const Table = TableComponent as React.FC<any>;

interface ProductData {
  _id: string;
  sku: string;
  name?: string;
  description?: string;
  category? : {
    _id: string,
    name: string
  }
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

// Interfaz de producto mapeada para la tabla
interface Product {
  id: string;
  sku: string;
  name: string;
  description: string;
  price: number;
  cost: number;
  profit: number;
  profitMargin: number;
  stock: number;
  minStock: number;
  category: string;
  brand: string;
  status: string;
  tags: string[];
  rawData: ProductData;
}

const ProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<ProductData | null>(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getProducts();
      console.log('Productos obtenidos:', data);
      
      // Mapear los datos del API a la estructura de la tabla
      const mappedProducts: Product[] = data.map((item: ProductData) => ({
        id: item._id,
        sku: item.sku || '',
        name: item.name || `Producto ${item.sku}`,
        description: item.description || 'Sin descripción',
        price: item.pricing?.price || 0,
        cost: item.pricing?.cost || 0,
        profit: item.profit || 0,
        profitMargin: item.profitMargin || 0,
        stock: item.stock?.quantity || 0,
        minStock: item.stock?.minStock || 0,
        category: item.category || { _id: '', name: 'Sin categoría' },
        brand: item.metadata?.brand || 'Sin marca',
        status: item.status || 'unknown',
        tags: item.tags || [],
        rawData: item,
      }));
      
      setProducts(mappedProducts);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Error al cargar productos');
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const columns: Column<Product>[] = [
    {
      key: 'sku',
      label: 'SKU',
      sortable: true,
      width: '100px',
      render: (value: string) => (
        <span className="font-mono text-sm font-semibold text-gray-700">{value}</span>
      )
    },
    {
        key: 'category',
        label: 'Categoría',
        sortable: true,
        width: '150px',
        render: (value: { _id: string, name: string }) => (
          <span className="text-gray-700">{value.name}</span>
        )


    },
    {
      key: 'name',
      label: 'Producto',
      sortable: true,
      width: '250px',
      render: (value: string, row: Product) => (
        <div>
          <div className="font-medium text-gray-900">{value}</div>
          {row.brand && (
            <div className="text-xs text-gray-500 mt-0.5">{row.brand}</div>
          )}
        </div>
      )
    },
    {
      key: 'status',
      label: 'Estado',
      sortable: true,
      width: '100px',
      render: (value: string) => (
        <span
          className={`px-2 py-1 rounded-full text-xs font-semibold capitalize ${
            value === 'active'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }`}
        >
          {value === 'active' ? 'Activo' : 'Inactivo'}
        </span>
      )
    },
   
    {
      key: 'price',
      label: 'Precio',
      sortable: true,
      width: '100px',
      render: (value: number) => (
        <span className="font-semibold text-green-600">${value.toFixed(2)}</span>
      )
    },
    {
      key: 'profitMargin',
      label: 'Margen',
      sortable: true,
      width: '100px',
      render: (value: number) => (
        <div className="flex items-center gap-1">
          <TrendingUp size={14} className="text-purple-600" />
          <span className="font-semibold text-purple-600">{value.toFixed(1)}%</span>
        </div>
      )
    },
    {
      key: 'stock',
      label: 'Stock',
      sortable: true,
      width: '100px',
      render: (value: number, row: Product) => {
        const isLow = value <= row.minStock;
        const isEmpty = value === 0;
        
        return (
          <span
            className={`px-3 py-1 rounded-full text-sm font-semibold inline-flex items-center gap-1 ${
              isEmpty
                ? 'bg-red-100 text-red-800'
                : isLow
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-green-100 text-green-800'
            }`}
          >
            <Package size={14} />
            {value}
          </span>
        );
      }
    },
   
    {
      key: 'actions',
      label: 'Acciones',
      width: '80px',
      render: (_: any, row: Product) => (
        <button
          onClick={(e) => {
            e.stopPropagation();
            setSelectedProduct(row.rawData);
          }}
          className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
          title="Ver detalles"
        >
          <Eye size={18} />
        </button>
      )
    }
  ];

  const handleRowClick = (product: Product) => {
    setSelectedProduct(product.rawData);
  };

  // Calcular estadísticas
  const stats = {
    total: products.length,
    totalValue: products.reduce((sum, p) => sum + (p.price * p.stock), 0),
    lowStock: products.filter(p => p.stock <= p.minStock && p.stock > 0).length,
    outOfStock: products.filter(p => p.stock === 0).length,
  };

  if (error) {
    return (
      <Layout>
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-gray-900">Productos</h1>
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
            {error}
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="space-y-6">
        {/* Estadísticas */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Productos</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">{stats.total}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-lg">
                <Package className="text-blue-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Valor Inventario</p>
                <p className="text-2xl font-bold text-gray-900 mt-1">
                  ${stats.totalValue.toFixed(2)}
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-lg">
                <DollarSign className="text-green-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Stock Bajo</p>
                <p className="text-2xl font-bold text-yellow-600 mt-1">{stats.lowStock}</p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-lg">
                <TrendingUp className="text-yellow-600" size={24} />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Sin Stock</p>
                <p className="text-2xl font-bold text-red-600 mt-1">{stats.outOfStock}</p>
              </div>
              <div className="p-3 bg-red-100 rounded-lg">
                <Package className="text-red-600" size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Tabla de Productos */}
        <div className="bg-white rounded-lg shadow">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
                <div className="text-gray-500">Cargando productos...</div>
              </div>
            </div>
          ) : (
            <Table
              columns={columns}
              data={products}
              itemsPerPage={10}
              searchableFields={['name', 'sku', 'brand', 'description']}
              onRowClick={handleRowClick}
              title="Catálogo de Productos"
              emptyMessage="No hay productos disponibles"
            />
          )}
        </div>
      </div>

      {/* Modal de Detalles */}
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </Layout>
  );
};

export default ProductsPage;