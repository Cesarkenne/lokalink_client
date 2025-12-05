import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logoBlack from '../src/assets/locaklinkBlack.png';
import leftBackground from '../src/assets/LetfbagroundLogin.png';

export default function PoliticConfidential() {
    const [isChecked, setIsChecked] = useState(false);

    return (
        <div className="min-h-screen w-full flex flex-col md:flex-row">
            <div className="hidden md:block md:w-[58%] relative">
                <img src={leftBackground} alt="Background" className="absolute inset-0 w-full h-full object-cover object-center" />
            </div>
            <div className="w-full md:w-[42%] flex flex-col items-center justify-center bg-white p-6 md:p-8">
                <div className="w-full max-w-md">
                    <div className="mb-6 md:mb-8 flex justify-center">
                        <img src={logoBlack} alt="Lokalink" className="h-10 md:h-12 w-auto" />
                    </div>
                    <h2 className="text-primary-black mb-6 md:mb-8 text-left text-2xl md:text-3xl font-semibold">Create a company account</h2>
                    <form className="flex flex-col gap-4 md:gap-6">
                        <div className="flex flex-col">
                            <label htmlFor="name" className="block mb-1 md:mb-2 text-primary-black text-sm md:text-base font-medium">Company name:</label>
                            <input 
                                type="text" 
                                id="name" 
                                name="name" 
                                required 
                                className="w-full p-2 md:p-3 border-2 border-gray-300 rounded-lg text-sm md:text-base font-inherit text-primary-black bg-white transition-colors focus:outline-none focus:border-primary-orange"
                            />
                        </div>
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
                        <div className="flex flex-col">
                            <label htmlFor="password" className="block mb-1 md:mb-2 text-primary-black text-sm md:text-base font-medium">Password:</label>
                            <input 
                                type="password" 
                                id="password" 
                                name="password" 
                                required 
                                className="w-full p-2 md:p-3 border-2 border-gray-300 rounded-lg text-sm md:text-base font-inherit text-primary-black bg-white transition-colors focus:outline-none focus:border-primary-orange"
                            />
                        </div>
                        <div className="flex flex-col">
                            <label htmlFor="confirmPassword" className="block mb-1 md:mb-2 text-primary-black text-sm md:text-base font-medium">Confirm password:</label>
                            <input 
                                type="password" 
                                id="confirmPassword" 
                                name="confirmPassword" 
                                required 
                                className="w-full p-2 md:p-3 border-2 border-gray-300 rounded-lg text-sm md:text-base font-inherit text-primary-black bg-white transition-colors focus:outline-none focus:border-primary-orange"
                            />
                        </div>
                        <div className="flex items-start gap-2">
                            <input 
                                type="checkbox" 
                                id="privacyPolicy" 
                                name="privacyPolicy" 
                                required
                                checked={isChecked}
                                onChange={(e) => setIsChecked(e.target.checked)}
                                className="mt-1 w-4 h-4 border-2 border-gray-300 rounded focus:ring-2 focus:ring-primary-orange"
                            />
                            <label htmlFor="privacyPolicy" className="text-sm text-primary-black">
                                I have read and agree to the{' '}
                                <Link to="/privacy-policy" className="text-primary-orange font-semibold hover:text-primary-black hover:underline">
                                    Privacy Policy
                                </Link>
                            </label>
                        </div>
                        <button 
                            type="submit" 
                            disabled={!isChecked}
                            className="mt-2 w-full rounded-lg border-2 border-primary-orange px-4 md:px-6 py-2 md:py-3 text-sm md:text-base font-medium font-inherit bg-primary-orange text-text-white cursor-pointer transition-all hover:bg-primary-black hover:border-primary-black focus:outline-none focus:ring-2 focus:ring-primary-orange focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Create account
                        </button>
                    </form>
                    <p className="mt-6 text-center text-primary-black">
                        <Link to="/login" className="text-primary-orange font-semibold hover:text-primary-black hover:underline">Already have an account? Log in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
}
