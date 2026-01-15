import React from 'react';

interface SectionProps {
    title: string;
    children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => {
    return (
        <div className="mb-4 pb-4 md:mb-8 md:pb-8 border-b-2 border-gray-400 last:border-0 last:mb-0 last:pb-0">
            <h2 className="font-['Montserrat'] uppercase font-bold text-[10px] md:text-sm tracking-wider text-[#1F1F1F] mb-2 md:mb-3">
                {title}
            </h2>
            <div className="text-[9px] md:text-[11px] leading-relaxed text-[#1F1F1F] font-['Roboto'] font-normal text-justify">
                {children}
            </div>
        </div>
    );
};

export default Section;
