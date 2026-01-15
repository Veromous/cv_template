import React from 'react';

const HeaderBanner: React.FC = () => {
    return (
        <div className="bg-[#1F1F1F] text-white p-4 md:p-8 h-24 md:h-48 flex flex-col justify-center items-end relative w-full">
            <div className="mr-2 md:mr-16">
                <h1 className="text-xl md:text-4xl font-['Montserrat'] font-bold uppercase tracking-widest leading-none text-right">
                    Thomas Robin
                </h1>
            </div>
        </div>
    );
};

export default HeaderBanner;
