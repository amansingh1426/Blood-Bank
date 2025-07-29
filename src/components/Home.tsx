import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Building2, Shield, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Home: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-red-600 to-red-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <Heart className="h-16 w-16 mx-auto mb-6 text-red-200" />
            <h1 className="text-5xl font-bold mb-6">Save Lives Through Blood Donation</h1>
            <p className="text-xl mb-8 text-red-100 max-w-3xl mx-auto">
              Connect donors with hospitals in need. Every donation can save up to three lives.
              Join our community of heroes making a difference.
            </p>
            {!user && (
              <div className="flex justify-center space-x-4">
                <Link
                  to="/register"
                  className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors flex items-center space-x-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  to="/login"
                  className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-white hover:text-red-600 transition-colors"
                >
                  Sign In
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">How BloodConnect Works</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our platform connects donors, hospitals, and administrators in a seamless ecosystem
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 rounded-xl bg-red-50 hover:bg-red-100 transition-colors">
              <Users className="h-12 w-12 text-red-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">For Donors</h3>
              <p className="text-gray-600 mb-6">
                Register as a donor, manage your profile, view donation history, and receive notifications when your blood type is needed.
              </p>
              <ul className="text-sm text-gray-600 text-left space-y-2">
                <li>• Easy registration process</li>
                <li>• Track donation history</li>
                <li>• Get matched with nearby hospitals</li>
                <li>• Receive emergency requests</li>
              </ul>
            </div>

            <div className="text-center p-8 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors">
              <Building2 className="h-12 w-12 text-blue-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">For Hospitals</h3>
              <p className="text-gray-600 mb-6">
                Manage blood inventory, create urgent requests, find compatible donors, and streamline your blood bank operations.
              </p>
              <ul className="text-sm text-gray-600 text-left space-y-2">
                <li>• Inventory management</li>
                <li>• Create blood requests</li>
                <li>• Find matching donors</li>
                <li>• Emergency notifications</li>
              </ul>
            </div>

            <div className="text-center p-8 rounded-xl bg-green-50 hover:bg-green-100 transition-colors">
              <Shield className="h-12 w-12 text-green-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Administration</h3>
              <p className="text-gray-600 mb-6">
                Comprehensive oversight of the entire system with user management, analytics, and quality control features.
              </p>
              <ul className="text-sm text-gray-600 text-left space-y-2">
                <li>• User verification</li>
                <li>• System analytics</li>
                <li>• Quality control</li>
                <li>• Compliance monitoring</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-red-600 mb-2">1,000+</div>
              <div className="text-gray-600">Registered Donors</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-blue-600 mb-2">50+</div>
              <div className="text-gray-600">Partner Hospitals</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-green-600 mb-2">2,500+</div>
              <div className="text-gray-600">Lives Saved</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-purple-600 mb-2">24/7</div>
              <div className="text-gray-600">Emergency Support</div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      {!user && (
        <div className="py-16 bg-red-600 text-white">
          <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl font-bold mb-4">Ready to Make a Difference?</h2>
            <p className="text-xl mb-8 text-red-100">
              Join thousands of donors and hundreds of hospitals in saving lives every day.
            </p>
            <Link
              to="/register"
              className="bg-white text-red-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-gray-50 transition-colors inline-flex items-center space-x-2"
            >
              <span>Register Now</span>
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default Home;