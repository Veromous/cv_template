import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const LeftSidebar: React.FC = () => {
    return (
        <div className="w-[30%] bg-[#E6E6E6] text-[#1F1F1F] p-2 md:p-8 pt-16 md:pt-32 flex flex-col gap-4 md:gap-10 font-['Roboto'] text-[8px] md:text-[11px] leading-relaxed">

            {/* 
               Profile image overlap handled in Layout.
               Top padding adjusted for smaller mobile image/layout.
            */}

            {/* COORDONNÉES */}
            <div className="border-b-2 border-gray-400 pb-2 md:pb-8 mb-2 md:mb-8">
                <h3 className="font-['Montserrat'] uppercase font-bold text-[10px] md:text-sm mb-2 md:mb-4 text-[#1F1F1F]">
                    Coordonnées
                </h3>
                <div className="flex flex-col gap-2 md:gap-3">
                    <div className="flex items-center gap-2 md:gap-3">
                        <div className="min-w-3 md:min-w-4 flex justify-center"><MapPin size={10} className="md:w-[14px] md:h-[14px] w-[10px] h-[10px] text-[#1F1F1F]" /></div>
                        <span>31000 Toulouse</span>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3">
                        <div className="min-w-3 md:min-w-4 flex justify-center"><Phone size={10} className="md:w-[14px] md:h-[14px] w-[10px] h-[10px] text-[#1F1F1F]" /></div>
                        <span>+33 1 23 45 67 8</span>
                    </div>
                    <div className="flex items-center gap-2 md:gap-3">
                        <div className="min-w-3 md:min-w-4 flex justify-center"><Mail size={10} className="md:w-[14px] md:h-[14px] w-[10px] h-[10px] text-[#1F1F1F]" /></div>
                        <span>thomas.robin@lc.fr</span>
                    </div>
                </div>
            </div>

            {/* COMPÉTENCES */}
            <div className="border-b-2 border-gray-400 pb-2 md:pb-8 mb-2 md:mb-8">
                <h3 className="font-['Montserrat'] uppercase font-bold text-[10px] md:text-sm mb-2 md:mb-4 text-[#1F1F1F]">
                    Compétences
                </h3>
                <ul className="list-none space-y-1 md:space-y-2">
                    {[
                        "Analyse des demandes clients",
                        "Création de plaquettes",
                        "Veille professionnelle",
                        "Habillage de sites web",
                        "Techniques de détourage",
                        "Illustrations vectorielles",
                        "Conception d'affiches",
                        "Règles typographiques",
                        "Réalisation de bannières web"
                    ].map((skill, index) => (
                        <li key={index} className="flex gap-1 md:gap-2 items-start">
                            <span className="text-[#1F1F1F] mt-[1px] md:mt-[2px]">•</span>
                            <span>{skill}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* LANGUE */}
            <div>
                <h3 className="font-['Montserrat'] uppercase font-bold text-[10px] md:text-sm mb-2 md:mb-4 text-[#1F1F1F]">
                    Langue
                </h3>
                <div className="space-y-2 md:space-y-4">
                    <div>
                        <div className="flex justify-between font-bold mb-0.5 md:mb-1">
                            <span>Anglais</span>
                            <span>C1</span>
                        </div>
                        <div className="w-full bg-white h-[4px] md:h-[6px] rounded-full">
                            <div className="bg-[#1F1F1F] h-[4px] md:h-[6px] w-[80%] rounded-full"></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between font-bold mb-0.5 md:mb-1">
                            <span>Espagnol</span>
                            <span>B1</span>
                        </div>
                        <div className="w-full bg-white h-[4px] md:h-[6px] rounded-full">
                            <div className="bg-[#1F1F1F] h-[4px] md:h-[6px] w-[50%] rounded-full"></div>
                        </div>
                    </div>
                    <div>
                        <div className="flex justify-between font-bold mb-0.5 md:mb-1">
                            <span>Arabe</span>
                            <span>A2</span>
                        </div>
                        <div className="w-full bg-white h-[4px] md:h-[6px] rounded-full">
                            <div className="bg-[#1F1F1F] h-[4px] md:h-[6px] w-[30%] rounded-full"></div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default LeftSidebar;
