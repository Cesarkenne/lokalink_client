import React from 'react';
import { Link } from 'react-router-dom';
import logoBlack from '../src/assets/locaklinkBlack.png';

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen w-full flex flex-col md:flex-row">
            <div className="hidden md:flex md:w-[58%] bg-gray-200 items-center justify-center">
                <p className="text-gray-400">Image</p>
            </div>
            <div className="w-full md:w-[42%] flex flex-col items-center justify-center bg-white p-6 md:p-8">
                <div className="mb-6 md:mb-8 flex justify-center">
                    <Link to="/">
                        <img src={logoBlack} alt="Lokalink" className="h-10 md:h-12 w-auto" />
                    </Link>
                </div>

                <h1 className="text-2xl md:text-4xl font-bold text-primary-black mb-4 md:mb-6">Privacy Policy</h1>
                
                <div className="prose max-w-none text-primary-black">
                    <p className="text-xs md:text-sm text-gray-500 mb-6 md:mb-8">Last updated: {new Date().toLocaleDateString()}</p>
                    
                    <section className="mb-6 md:mb-8">
                        <h2 className="text-xl md:text-2xl font-semibold text-primary-black mb-3 md:mb-4">1. Introduction</h2>
                        <p className="mb-3 md:mb-4">
                            Welcome to Lokalink. We are committed to protecting your personal information and your privacy.
                            This policy explains how we collect, use, and protect your data when you use our services.
                        </p>
                    </section>

                    <section className="mb-6 md:mb-8">
                        <h2 className="text-xl md:text-2xl font-semibold text-primary-black mb-3 md:mb-4">2. Data collected</h2>
                        <p className="mb-3 md:mb-4">We collect information you provide directly:</p>
                        <ul className="list-disc list-inside mb-3 md:mb-4 ml-4">
                            <li>Name and contact details</li>
                            <li>Email address</li>
                            <li>Password (encrypted)</li>
                            <li>Any other information you provide voluntarily</li>
                        </ul>
                    </section>

                    <section className="mb-6 md:mb-8">
                        <h2 className="text-xl md:text-2xl font-semibold text-primary-black mb-3 md:mb-4">3. How we use your data</h2>
                        <p className="mb-3 md:mb-4">We use your information to:</p>
                        <ul className="list-disc list-inside mb-3 md:mb-4 ml-4">
                            <li>Provide, maintain, and improve our services</li>
                            <li>Process your requests and bookings</li>
                            <li>Send you technical and support notifications</li>
                            <li>Respond to your questions and feedback</li>
                        </ul>
                    </section>

                    <section className="mb-6 md:mb-8">
                        <h2 className="text-xl md:text-2xl font-semibold text-primary-black mb-3 md:mb-4">4. Data security</h2>
                        <p className="mb-3 md:mb-4">
                            We implement appropriate technical and organizational measures to protect your data
                            against unauthorized access, modification, or disclosure.
                        </p>
                    </section>

                    <section className="mb-6 md:mb-8">
                        <h2 className="text-xl md:text-2xl font-semibold text-primary-black mb-3 md:mb-4">5. Contact</h2>
                        <p className="mb-3 md:mb-4">For any questions about this policy, please contact us.</p>
                    </section>
                </div>

                <div className="mt-6 md:mt-8 text-center">
                    <Link 
                        to="/login/loginUp" 
                        className="text-primary-orange font-semibold hover:text-primary-black hover:underline"
                    >
                        ← Back to sign up
                    </Link>
                </div>
            </div>
        </div>
    );
}

