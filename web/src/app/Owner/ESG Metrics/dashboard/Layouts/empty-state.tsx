import type React from "react";

interface EmptyStateProps {
  type: "general" | "environment" | "social" | "governance";
}

const EmptyState: React.FC<EmptyStateProps> = ({ type }) => {
  const messages = {
    general: {
      title: "Aucune donnée ESG disponible",
      description: "Veuillez synchroniser les données ESG pour commencer.",
    },
    environment: {
      title: "Aucune donnée environnementale disponible",
      description: "Veuillez synchroniser les données ESG pour commencer.",
    },
    social: {
      title: "Aucune donnée sociale disponible",
      description: "Veuillez synchroniser les données ESG pour commencer.",
    },
    governance: {
      title: "Aucune donnée de gouvernance disponible",
      description: "Veuillez synchroniser les données ESG pour commencer.",
    },
  };

  const message = messages[type];

  return (
    <div className="text-center py-10">
      <h3 className="text-lg font-medium">{message.title}</h3>
      <p className="text-gray-500 dark:text-gray-400 mt-2">
        {message.description}
      </p>
    </div>
  );
};

export default EmptyState;
