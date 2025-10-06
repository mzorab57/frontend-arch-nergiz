import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/axios';
import { 
  getPortfolioImagesByPortfolioId, 
  createPortfolioImage, 
  updatePortfolioImage, 
  deletePortfolioImage,
  setPrimaryImage 
} from '@/lib/portfolioImageApi';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import PortfolioImageForm from '@/components/PortfolioImageForm';
import { toast } from 'react-hot-toast';

export default function PortfolioImagesList() {
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [portfolioId, setPortfolioId] = useState('');
  const [portfolioSearch, setPortfolioSearch] = useState('');
  const [showPortfolioDropdown, setShowPortfolioDropdown] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const queryClient = useQueryClient();
  
  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 300);
    return () => clearTimeout(timer);
  }, [search]);
  
  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.portfolio-dropdown')) {
        setShowPortfolioDropdown(false);
      }
    };
    
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);
  
  // Fetch portfolios for dropdown
  const { data: portfoliosData } = useQuery({
    queryKey: ['portfolio-dropdown'],
    queryFn: async () => {
      return (await api.get('/portfolios', { params: { limit: 1000 } })).data;
    },
    refetchOnWindowFocus: false
  });
  
  const portfolios = portfoliosData?.data || [];
  
  // Get selected portfolio name
  const selectedPortfolio = portfolios.find(p => p.id == portfolioId);
  
  // Initialize portfolio search with selected portfolio name
  useEffect(() => {
    if (selectedPortfolio && !portfolioSearch) {
      setPortfolioSearch(selectedPortfolio.name);
    }
  }, [selectedPortfolio, portfolioSearch]);

  // Fetch portfolio images
  const { data, isLoading, error, refetch } = useQuery({
    queryKey: ['portfolio-images', portfolioId],
    queryFn: async () => {
      if (!portfolioId) return { success: true, data: [] };
      return await getPortfolioImagesByPortfolioId(portfolioId);
    },
    enabled: !!portfolioId,
    refetchOnWindowFocus: false
  });

  const createMutation = useMutation({
    mutationFn: createPortfolioImage,
    onSuccess: () => {
      queryClient.invalidateQueries(['portfolio-images']);
      toast.success('Portfolio image created successfully');
      setIsModalOpen(false);
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Failed to create portfolio image';
      toast.error(message);
    }
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, ...data }) => updatePortfolioImage(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['portfolio-images']);
      toast.success('Portfolio image updated successfully');
      setIsModalOpen(false);
      setSelectedImage(null);
    },
    onError: (error) => {
      const message = error.response?.data?.error || 'Failed to update portfolio image';
      toast.error(message);
    }
  });

  const deleteMutation = useMutation({
    mutationFn: deletePortfolioImage,
    onSuccess: () => {
      queryClient.invalidateQueries(['portfolio-images']);
      toast.success('Portfolio image deleted successfully');
      setIsDeleteModalOpen(false);
      setSelectedImage(null);
    },
    onError: () => {
      toast.error('Failed to delete portfolio image');
    }
  });

  const setPrimaryMutation = useMutation({
    mutationFn: setPrimaryImage,
    onSuccess: () => {
      queryClient.invalidateQueries(['portfolio-images']);
      toast.success('Primary image updated successfully');
    },
    onError: () => {
      toast.error('Failed to set primary image');
    }
  });

  const handleSubmit = (formData) => {
    if (!formData) {
      setIsModalOpen(false);
      setSelectedImage(null);
      return;
    }

    if (selectedImage) {
      updateMutation.mutate({ ...formData, id: selectedImage.id });
    } else {
      createMutation.mutate(formData);
    }
  };

  const handleEdit = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  const handleDelete = (image) => {
    setSelectedImage(image);
    setIsDeleteModalOpen(true);
  };

  const confirmDelete = () => {
    if (selectedImage) {
      deleteMutation.mutate(selectedImage.id);
    }
  };

  const handleSetPrimary = (imageId) => {
    setPrimaryMutation.mutate(imageId);
  };

  const images = data?.data || [];
  
  // Filter portfolios based on search
  const filteredPortfolios = portfolios.filter(portfolio => 
    portfolio.name.toLowerCase().includes(portfolioSearch.toLowerCase()) ||
    (portfolio.type && portfolio.type.toLowerCase().includes(portfolioSearch.toLowerCase()))
  );
  
  const handlePortfolioSelect = (portfolio) => {
    setPortfolioId(portfolio.id);
    setPortfolioSearch(portfolio.name);
    setShowPortfolioDropdown(false);
  };
  
  const handlePortfolioSearchChange = (e) => {
    setPortfolioSearch(e.target.value);
    setShowPortfolioDropdown(true);
    setSelectedIndex(-1);
    if (!e.target.value) {
      setPortfolioId('');
    }
  };
  
  const handleClearSelection = () => {
    setPortfolioId('');
    setPortfolioSearch('');
    setShowPortfolioDropdown(false);
    setSelectedIndex(-1);
  };
  
  const handleKeyDown = (e) => {
    if (!showPortfolioDropdown) return;
    
    const visiblePortfolios = filteredPortfolios.slice(0, 50);
    
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev < visiblePortfolios.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => 
          prev > 0 ? prev - 1 : visiblePortfolios.length - 1
        );
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && visiblePortfolios[selectedIndex]) {
          handlePortfolioSelect(visiblePortfolios[selectedIndex]);
        }
        break;
      case 'Escape':
        setShowPortfolioDropdown(false);
        setSelectedIndex(-1);
        break;
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Portfolio Images</h1>
          <p className="text-gray-600">Manage portfolio images and their display order</p>
        </div>
        <Button
          onClick={() => {
            setSelectedImage(null);
            setIsModalOpen(true);
          }}
          className="bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-600 hover:to-cyan-700"
          disabled={!portfolioId}
        >
          ➕ Add Image
        </Button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative portfolio-dropdown">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Portfolio
            </label>
            <div className="relative">
              <input
                 type="text"
                 value={portfolioSearch}
                 onChange={handlePortfolioSearchChange}
                 onFocus={() => setShowPortfolioDropdown(true)}
                 onKeyDown={handleKeyDown}
                 placeholder="Search portfolios by name or type..."
                 className="w-full rounded-md border border-gray-300 px-3 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                 autoComplete="off"
               />
              <div className="absolute inset-y-0 right-0 flex items-center pr-3">
                 {portfolioSearch && (  
                   <button
                     type="button"
                     onClick={handleClearSelection}
                     className="mr-2 p-1 hover:bg-gray-100 rounded-full transition-colors"
                   >
                     <svg className="h-4 w-4 text-gray-400 hover:text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                       <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                     </svg>
                   </button>
                 )}
                 <svg className="h-4 w-4 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                 </svg>
               </div>
              
              {/* Dropdown */}
               {showPortfolioDropdown && filteredPortfolios.length > 0 && (
                 <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg max-h-60 overflow-auto">
                   {filteredPortfolios.slice(0, 50).map((portfolio, index) => (
                     <div
                       key={portfolio.id}
                       onClick={() => handlePortfolioSelect(portfolio)}
                       className={`px-3 py-2 cursor-pointer border-b border-gray-100 last:border-b-0 transition-colors ${
                         index === selectedIndex 
                           ? 'bg-cyan-100 text-cyan-900' 
                           : 'hover:bg-gray-100'
                       }`}
                     >
                       <div className="font-medium">{portfolio.name}</div>
                       {portfolio.type && (
                         <div className={`text-sm ${
                           index === selectedIndex ? 'text-cyan-700' : 'text-gray-500'
                         }`}>Type: {portfolio.type}</div>
                       )}
                       {portfolio.category_name && (
                         <div className={`text-xs ${
                           index === selectedIndex ? 'text-cyan-600' : 'text-gray-400'
                         }`}>Category: {portfolio.category_name}</div>
                       )}
                     </div>
                   ))}
                  {filteredPortfolios.length > 50 && (
                    <div className="px-3 py-2 text-sm text-gray-500 bg-gray-50">
                      Showing first 50 results. Type more to narrow down.
                    </div>
                  )}
                </div>
              )}
              
              {/* No results */}
              {showPortfolioDropdown && portfolioSearch && filteredPortfolios.length === 0 && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded-md shadow-lg">
                  <div className="px-3 py-2 text-gray-500">No portfolios found</div>
                </div>
              )}
            </div>
            
            {/* Selected portfolio info */}
            {selectedPortfolio && (
              <div className="mt-2 p-2 bg-cyan-50 border border-cyan-200 rounded-md">
                <div className="text-sm font-medium text-cyan-900">Selected: {selectedPortfolio.name}</div>
                {selectedPortfolio.type && (
                  <div className="text-xs text-cyan-700">Type: {selectedPortfolio.type}</div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-cyan-600"></div>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
          <p className="text-red-600">Error loading portfolio images. Please try again.</p>
        </div>
      )}

      {/* No Portfolio Selected */}
      {!portfolioId && !isLoading && (
        <div className="bg-gray-50 border border-gray-200 rounded-lg p-8 text-center">
          <p className="text-gray-500">Please select a portfolio to view its images</p>
        </div>
      )}

      {/* Images Grid */}
      {portfolioId && !isLoading && (
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {images.length === 0 ? (
            <div className="p-8 text-center">
              <p className="text-gray-500">No images found for this portfolio</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 p-6">
              {images.map((image) => (
                <div key={image.id} className="relative group">
                  <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden">
                    <img
                      src={image.image_full_url || image.image_url}
                      alt="Portfolio image"
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.target.src = '/placeholder-image.png';
                      }}
                    />
                  </div>
                  
                  {/* Primary Badge */}
                  {image.is_primary == 1 && (
                    <div className="absolute top-2 left-2 bg-green-500 text-white px-2 py-1 rounded text-xs font-medium">
                      Primary
                    </div>
                  )}
                  
                  {/* Display Order */}
                  <div className="absolute top-2 right-2 bg-black bg-opacity-50 text-white px-2 py-1 rounded text-xs">
                    Order: {image.display_order}
                  </div>
                  
                  {/* Actions */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-200 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div className="flex space-x-2">
                      {image.is_primary != 1 && (
                        <Button
                          onClick={() => handleSetPrimary(image.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 text-sm"
                        >
                          Set Primary
                        </Button>
                      )}
                      <Button
                        onClick={() => handleEdit(image)}
                        className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 text-sm"
                      >
                        Edit
                      </Button>
                      <Button
                        onClick={() => handleDelete(image)}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 text-sm"
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedImage(null);
        }}
        title={selectedImage ? 'Edit Portfolio Image' : 'Add Portfolio Image'}
      >
        <PortfolioImageForm
          image={selectedImage}
          portfolioId={portfolioId}
          onSubmit={handleSubmit}
          onCancel={() => {
            setIsModalOpen(false);
            setSelectedImage(null);
          }}
          isLoading={createMutation.isPending || updateMutation.isPending}
        />
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setSelectedImage(null);
        }}
        title="Delete Portfolio Image"
      >
        <div className="p-6">
          <p className="text-gray-600 mb-6">
            Are you sure you want to delete this portfolio image? This action cannot be undone.
          </p>
          <div className="flex justify-end space-x-3">
            <Button
              onClick={() => {
                setIsDeleteModalOpen(false);
                setSelectedImage(null);
              }}
              className="bg-gray-500 hover:bg-gray-600 text-white"
            >
              Cancel
            </Button>
            <Button
              onClick={confirmDelete}
              className="bg-red-500 hover:bg-red-600 text-white"
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}