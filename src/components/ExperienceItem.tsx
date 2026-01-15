import React from 'react';

interface ExperienceItemProps {
    date: string;
    role: string;
    company: string;
    city?: string;
    children?: React.ReactNode;
}

const ExperienceItem: React.FC<ExperienceItemProps> = ({ date, role, company, city, children }) => {
    return (
        <div className="mb-5 last:mb-0">
            <div className="font-bold text-[#1F1F1F] mb-[2px]">{date}</div>
            <div className="italic text-[#1F1F1F] mb-1">
                {role} <span className="font-normal not-italic">–</span> {company}
                {city && <span>, {city}</span>}
            </div>
            <div className="pl-0 mt-1">
                {children}
            </div>
        </div>
    );
};

export default ExperienceItem;
