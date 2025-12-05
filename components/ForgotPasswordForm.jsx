import React from 'react';
import { Link } from 'react-router-dom';
import centerBackground from '../src/assets/centerBacground.png';

export default function ForgotPasswordForm() {
    return (
        <div className="min-h-screen w-full relative flex items-center justify-center p-4 md:p-8">
            <img 
                src={centerBackground} 
                alt="Background" 
                className="hidden md:block absolute inset-0 w-full h-full object-cover object-center" 
            />
            <div className="absolute inset-0 bg-white md:bg-black md:bg-opacity-40"></div>
            <div className="relative z-10 w-full max-w-md bg-white border-2 border-primary-orange rounded-xl shadow-lg p-6 md:p-10">
                <h2 className="text-primary-black mb-4 md:mb-6 text-center text-2xl md:text-3xl font-semibold">Forgot password</h2>
                <form className="flex flex-col gap-4 md:gap-6">
                    <div className="flex flex-col">
                        <label htmlFor="email" className="block mb-1 md:mb-2 text-primary-black text-sm md:text-base font-medium">Email:</label>
                        <input 
                            type="email" 
                            id="email" 
                            name="email" 
                            required 
                            className="w-full p-2 md:p-3 border-2 border-gray-300 rounded-lg text-sm md:text-base font-inherit text-primary-black bg-white transition-colors focus:outline-none focus:border-primary-orange"
                        />
                    </div>
                    <button 
                        type="submit" 
                        className="mt-2 w-full rounded-lg border-2 border-primary-orange px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-medium font-inherit bg-primary-orange text-text-white cursor-pointer transition-all hover:bg-primary-black hover:border-primary-black focus:outline-none focus:ring-2 focus:ring-primary-orange focus:ring-offset-2"
                    >
                        Send reset link
                    </button>
                </form>
                <div className="mt-6 text-center text-primary-black text-sm md:text-base">
                    <Link to="/login" className="text-gray-500 hover:text-primary-orange font-medium transition-colors">Back to login</Link>
                </div>
            </div>
        </div>
    );
}
