import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-white border-t border-gray-100 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    <div className="col-span-2 lg:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-sm">Q</span>
                            </div>
                            <span className="text-xl font-bold text-gray-900">Queuify</span>
                        </div>
                        <p className="text-gray-500 max-w-xs mb-6">
                            Making waiting a thing of the past with smart virtual queues and real-time appointment management.
                        </p>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-6">Product</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">Features</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">Pricing</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">Integrations</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">About Us</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">Careers</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">Contact</a></li>
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-bold text-gray-900 mb-6">Resources</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">Documentation</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">Help Center</a></li>
                            <li><a href="#" className="text-gray-500 hover:text-indigo-600 transition-colors">API Status</a></li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-gray-400 text-sm">© 2026 Queuify Inc. All rights reserved.</p>
                    <div className="flex gap-6">
                        <a href="#" className="text-gray-400 hover:text-indigo-600 text-sm">Privacy Policy</a>
                        <a href="#" className="text-gray-400 hover:text-indigo-600 text-sm">Terms of Service</a>
                        <a href="#" className="text-gray-400 hover:text-indigo-600 text-sm">Security</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
