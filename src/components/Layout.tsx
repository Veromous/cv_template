import React from 'react';
import HeaderBanner from './HeaderBanner';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-gray-100 p-0 md:p-8 flex justify-center items-start print:p-0 font-['Roboto'] overflow-x-hidden md:overflow-x-auto">
            <div className="w-full md:w-[210mm] md:min-w-[210mm] min-h-[297mm] bg-white shadow-2xl flex flex-col relative print:shadow-none print:w-full print:max-w-none mx-auto">

                {/* Full Width Header */}
                <div className="relative">
                    <HeaderBanner />

                    {/* Profile Image - Responsive Size and Position */}
                    <div className="absolute left-[15%] transform -translate-x-1/2 -bottom-10 md:-bottom-16 w-20 h-20 md:w-40 md:h-40 bg-gray-300 shadow-lg z-20">
                        <img
                            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?fit=crop&w=300&h=300"
                            alt="Thomas Robin"
                            className="w-full h-full object-cover"
                        />
                    </div>
                </div>

                {/* Main Content Columns - Fixed Flex Row (No Mobile Stacking) */}
                <div className="flex flex-row flex-1">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default Layout;
