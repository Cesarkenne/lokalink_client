import React from 'react';
import { Link } from 'react-router-dom';
import welcomeBackground from '../src/assets/welcomeBackgrou.png';
import logoWhite from '../src/assets/locaklinkWhite.png';

export default function Welcome() {
    return (
        <div 
            className="min-h-screen w-full flex flex-col items-center justify-center relative overflow-hidden"
        >
            {/* Background Image */}
            <img 
                src={welcomeBackground}
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover object-center"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
            
            {/* Overlay for better readability */}
            <div className="absolute inset-0 bg-black bg-opacity-40"></div>
            
            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4">
                {/* Logo */}
                <div className="mb-8">
                    <img src={logoWhite} alt="Lokalink" className="h-12 md:h-16 w-auto" />
                </div>
                
                {/* Welcome Title */}
                <h1 className="text-2xl mb-7 md:text-3xl lg:text-4xl font-bold text-text-white mb-3 leading-tight">
                    Welcome to Lokalink
                </h1>
                <p className="text-base md:text-lg lg:text-xl text-text-white mb-8 max-w-xl">
                    Join our community and discover new opportunities
                </p>
                
                {/* Action Buttons */}
                <div className="flex sm:flex-row gap-4 md:gap-6">
                    <Link 
                        to="/login"
                        className="px-2 py-1 rounded-lg border-2 border-primary-orange bg-primary-orange text-text-white font-semibold text-lg transition-all hover:bg-primary-black hover:border-primary-black focus:outline-none focus:ring-2 focus:ring-primary-orange focus:ring-offset-2"
                    >
                        Login
                    </Link>
                    <Link 
                        to="/login/loginUp"
                        className="px-2 py-1 rounded-lg border-2 border-text-white bg-transparent text-text-white font-semibold text-lg transition-all hover:bg-text-white hover:text-primary-black focus:outline-none focus:ring-2 focus:ring-text-white focus:ring-offset-2"
                    >
                        Sign Up
                    </Link>
                </div>
            </div>
        </div>
    );
}