import React, { useState, useEffect } from 'react';
import { Plus, Building2, Users, Calendar, MapPin, AlertTriangle, Search, Edit3, Trash2 } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

interface BloodInventory {
  bloodType: string;
  units: number;
  expiryDate: string;
  status: 'good' | 'low' | 'critical';
}

interface BloodRequest {
  id: string;
  bloodType: string;
  units: number;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  patientDetails: string;
  dateNeeded: string;
  status: 'active' | 'fulfilled' | 'cancelled';
  createdAt: string;
}

interface Donor {
  id: string;
  name: string;
  bloodType: string;
  location: string;
  phone: string;
  lastDonation: string;
  status: 'available' | 'not_available';
}

const HospitalDashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [inventory, setInventory] = useState<BloodInventory[]>([]);
  const [requests, setRequests] = useState<BloodRequest[]>([]);
  const [donors, setDonors] = useState<Donor[]>([]);
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [requestForm, setRequestForm] = useState({
    bloodType: '',
    units: '',
    urgency: 'medium',
    patientDetails: '',
    dateNeeded: ''
  });

  useEffect(() => {
    // Mock data - in real app, this would come from API
    setInventory([
      { bloodType: 'A+', units: 25, expiryDate: '2024-02-15', status: 'good' },
      { bloodType: 'A-', units: 8, expiryDate: '2024-02-10', status: 'low' },
      { bloodType: 'B+', units: 15, expiryDate: '2024-02-20', status: 'good' },
      { bloodType: 'B-', units: 3, expiryDate: '2024-02-05', status: 'critical' },
      { bloodType: 'AB+', units: 12, expiryDate: '2024-02-18', status: 'good' },
      { bloodType: 'AB-', units: 2, expiryDate: '2024-02-08', status: 'critical' },
      { bloodType: 'O+', units: 30, expiryDate: '2024-02-25', status: 'good' },
      { bloodType: 'O-', units: 5, expiryDate: '2024-02-12', status: 'low' },
    ]);

    setRequests([
      {
        id: '1',
        bloodType: 'O-',
        units: 2,
        urgency: 'critical',
        patientDetails: 'Emergency surgery patient',
        dateNeeded: '2024-01-20',
        status: 'active',
        createdAt: '2024-01-18'
      },
      {
        id: '2',
        bloodType: 'A+',
        units: 3,
        urgency: 'high',
        patientDetails: 'Cancer treatment patient',
        dateNeeded: '2024-01-25',
        status: 'active',
        createdAt: '2024-01-19'
      }
    ]);

    setDonors([
      {
        id: '1',
        name: 'John Smith',
        bloodType: 'O-',
        location: 'Downtown',
        phone: '+1234567890',
        lastDonation: '2023-10-15',
        status: 'available'
      },
      {
        id: '2',
        name: 'Sarah Johnson',
        bloodType: 'A+',
        location: 'North District',
        phone: '+1234567891',
        lastDonation: '2023-11-02',
        status: 'available'
      },
      {
        id: '3',
        name: 'Mike Davis',
        bloodType: 'B+',
        location: 'South Area',
        phone: '+1234567892',
        lastDonation: '2024-01-05',
        status: 'not_available'
      }
    ]);
  }, []);

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newRequest: BloodRequest = {
      id: Date.now().toString(),
      bloodType: requestForm.bloodType,
      units: parseInt(requestForm.units),
      urgency: requestForm.urgency as any,
      patientDetails: requestForm.patientDetails,
      dateNeeded: requestForm.dateNeeded,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0]
    };
    
    setRequests([newRequest, ...requests]);
    setRequestForm({
      bloodType: '',
      units: '',
      urgency: 'medium',
      patientDetails: '',
      dateNeeded: ''
    });
    setShowRequestForm(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'good': return 'bg-green-100 text-green-800';
      case 'low': return 'bg-yellow-100 text-yellow-800';
      case 'critical': return 'bg-red-100 text-red-800';
      case 'active': return 'bg-blue-100 text-blue-800';
      case 'fulfilled': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-gray-100 text-gray-800';
      case 'available': return 'bg-green-100 text-green-800';
      case 'not_available': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'critical': return 'bg-red-100 text-red-800';
      case 'high': return 'bg-orange-100 text-orange-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredDonors = donors.filter(donor =>
    donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donor.bloodType.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donor.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Hospital Dashboard</h1>
          <p className="text-gray-600">Manage blood inventory and requests for {user?.hospitalName || 'Your Hospital'}</p>
        </div>

        {/* Tab Navigation */}
        <div className="border-b border-gray-200 mb-8">
          <nav className="-mb-px flex space-x-8">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'inventory', label: 'Blood Inventory' },
              { id: 'requests', label: 'Blood Requests' },
              { id: 'donors', label: 'Find Donors' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-2 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <Building2 className="h-8 w-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Units</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {inventory.reduce((sum, item) => sum + item.units, 0)}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <AlertTriangle className="h-8 w-8 text-red-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Critical Units</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {inventory.filter(item => item.status === 'critical').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <Calendar className="h-8 w-8 text-orange-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Active Requests</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {requests.filter(req => req.status === 'active').length}
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex items-center">
                  <Users className="h-8 w-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Available Donors</p>
                    <p className="text-2xl font-bold text-gray-900">
                      {donors.filter(donor => donor.status === 'available').length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <button
                  onClick={() => setShowRequestForm(true)}
                  className="flex items-center justify-center space-x-2 bg-red-600 text-white px-4 py-3 rounded-md hover:bg-red-700 transition-colors"
                >
                  <Plus className="h-5 w-5" />
                  <span>Create Blood Request</span>
                </button>
                <button
                  onClick={() => setActiveTab('donors')}
                  className="flex items-center justify-center space-x-2 bg-blue-600 text-white px-4 py-3 rounded-md hover:bg-blue-700 transition-colors"
                >
                  <Search className="h-5 w-5" />
                  <span>Find Donors</span>
                </button>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Requests</h3>
              <div className="space-y-3">
                {requests.slice(0, 3).map((request) => (
                  <div key={request.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-md">
                    <div>
                      <p className="font-medium text-gray-900">{request.bloodType} - {request.units} units</p>
                      <p className="text-sm text-gray-600">{request.patientDetails}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getUrgencyColor(request.urgency)}`}>
                        {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
                      </span>
                      <p className="text-xs text-gray-500 mt-1">Due: {request.dateNeeded}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Inventory Tab */}
        {activeTab === 'inventory' && (
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-medium text-gray-900">Blood Inventory</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Blood Type
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Units Available
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Expiry Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {inventory.map((item) => (
                    <tr key={item.bloodType}>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {item.bloodType}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.units}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.expiryDate}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(item.status)}`}>
                          {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Requests Tab */}
        {activeTab === 'requests' && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-medium text-gray-900">Blood Requests</h3>
              <button
                onClick={() => setShowRequestForm(true)}
                className="flex items-center space-x-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
              >
                <Plus className="h-5 w-5" />
                <span>New Request</span>
              </button>
            </div>

            <div className="space-y-4">
              {requests.map((request) => (
                <div key={request.id} className="bg-white p-6 rounded-lg shadow-md">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h4 className="text-lg font-medium text-gray-900">
                        {request.bloodType} - {request.units} units
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">{request.patientDetails}</p>
                    </div>
                    <div className="flex space-x-2">
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getUrgencyColor(request.urgency)}`}>
                        {request.urgency.charAt(0).toUpperCase() + request.urgency.slice(1)}
                      </span>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(request.status)}`}>
                        {request.status.charAt(0).toUpperCase() + request.status.slice(1)}
                      </span>
                    </div>
                  </div>
                  
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Needed by:</span> {request.dateNeeded}
                    </div>
                    <div>
                      <span className="font-medium">Created:</span> {request.createdAt}
                    </div>
                  </div>

                  <div className="mt-4 flex space-x-2">
                    <button className="flex items-center space-x-1 text-blue-600 hover:text-blue-700">
                      <Edit3 className="h-4 w-4" />
                      <span>Edit</span>
                    </button>
                    <button className="flex items-center space-x-1 text-red-600 hover:text-red-700">
                      <Trash2 className="h-4 w-4" />
                      <span>Cancel</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Donors Tab */}
        {activeTab === 'donors' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-medium text-gray-900">Find Donors</h3>
                <div className="relative">
                  <Search className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search by name, blood type, or location..."
                    className="pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredDonors.map((donor) => (
                  <div key={donor.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-medium text-gray-900">{donor.name}</h4>
                        <p className="text-sm text-gray-600">{donor.bloodType}</p>
                      </div>
                      <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(donor.status)}`}>
                        {donor.status === 'available' ? 'Available' : 'Not Available'}
                      </span>
                    </div>
                    
                    <div className="space-y-2 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{donor.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>Last donation: {donor.lastDonation}</span>
                      </div>
                    </div>

                    <button
                      disabled={donor.status !== 'available'}
                      className="w-full mt-4 px-4 py-2 bg-blue-600 text-white text-sm rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                    >
                      Contact Donor
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Request Form Modal */}
        {showRequestForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg p-6 w-full max-w-md">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Create Blood Request</h3>
              <form onSubmit={handleRequestSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Blood Type
                  </label>
                  <select
                    required
                    value={requestForm.bloodType}
                    onChange={(e) => setRequestForm({...requestForm, bloodType: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="">Select blood type</option>
                    {['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'].map(type => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Units Needed
                  </label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={requestForm.units}
                    onChange={(e) => setRequestForm({...requestForm, units: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Urgency
                  </label>
                  <select
                    value={requestForm.urgency}
                    onChange={(e) => setRequestForm({...requestForm, urgency: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                    <option value="critical">Critical</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Date Needed
                  </label>
                  <input
                    type="date"
                    required
                    value={requestForm.dateNeeded}
                    onChange={(e) => setRequestForm({...requestForm, dateNeeded: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Patient Details
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={requestForm.patientDetails}
                    onChange={(e) => setRequestForm({...requestForm, patientDetails: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-red-500 focus:border-red-500"
                    placeholder="Brief description of patient condition..."
                  />
                </div>

                <div className="flex space-x-4">
                  <button
                    type="submit"
                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700 transition-colors"
                  >
                    Create Request
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowRequestForm(false)}
                    className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-md hover:bg-gray-400 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default HospitalDashboard;