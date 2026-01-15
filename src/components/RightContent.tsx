import React from 'react';
import Section from './Section';
import ExperienceItem from './ExperienceItem';

const RightContent: React.FC = () => {
    return (
        <div className="w-[70%] bg-white flex flex-col font-['Roboto']">
            {/* Header is now in Layout.tsx */}

            <div className="p-4 md:p-8 pt-4 md:pt-6">
                <Section title="Profil Professionnel">
                    <p className="mb-4 text-justify">
                        Graphiste confirmé avec 8 ans d'expérience en création de contenu graphique pour les réseaux sociaux (Facebook, LinkedIn, Twitter, Instagram). Auteur de plus de 500 créations fixes et animées avec une excellente maîtrise de l'Adobe Creative Suite et de bonnes connaissances en stratégies d'acquisition de trafic (SEO, SEA).
                    </p>
                </Section>

                <Section title="Parcours Professionnel">
                    <ExperienceItem
                        date="Févr 2016 - Actuel"
                        role="Graphiste"
                        company="TT Créations"
                        city="Toulouse"
                    >
                        <ul className="list-none space-y-1">
                            <li className="flex items-start gap-2">
                                <span className="mt-[3px]">•</span>
                                <span>Élaborer des visuels de tout type (catalogues, flyers, affiches, cartes de visite...) dans les délais prévus.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-[3px]">•</span>
                                <span>Effectuer un retouche d'images et de photographies (travail de colorimétrie, définition du cadrage, travail de composition).</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-[3px]">•</span>
                                <span>Évaluer les concepts créatifs en fonction du brief client et des contraintes budgétaires.</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-[3px]">•</span>
                                <span>Apporter des idées lors des réunions au sein du service créatif.</span>
                            </li>
                        </ul>
                    </ExperienceItem>

                    <ExperienceItem
                        date="Avr 2014 - Janv 2016"
                        role="Graphiste junior"
                        company="Publica"
                        city="Toulouse"
                    >
                        <ul className="list-none space-y-1">
                            <li className="flex items-start gap-2">
                                <span className="mt-[3px]">•</span>
                                <span>Créer des visuels print et web (30 visuels au total).</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-[3px]">•</span>
                                <span>Mettre en place une stratégie web marketing sous la tutelle du directeur du stage (la stratégie en question a augmenté les ventes du client de 10 %).</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="mt-[3px]">•</span>
                                <span>Concevoir des maquettes pour des sites vitrines (15 maquettes conçues pendant le stage).</span>
                            </li>
                        </ul>
                    </ExperienceItem>
                </Section>

                <Section title="Formation">
                    <ExperienceItem
                        date="2014"
                        role="DUT MMI"
                        company="IUT de Toulouse"
                    >
                        <div>Métiers du multimédia et de l'Internet</div>
                    </ExperienceItem>
                </Section>

                <Section title="Centres d'Intérêt">
                    <div className="flex flex-col gap-1 leading-relaxed">
                        <div>Tennis : pratique régulière depuis 4 ans</div>
                        <div>Échecs : membre actif du club Échiquier Toulouse depuis fin 2019</div>
                    </div>
                </Section>
            </div>
        </div>
    );
};

export default RightContent;
