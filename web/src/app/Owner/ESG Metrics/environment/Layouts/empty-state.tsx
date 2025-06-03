import type React from "react";
const EmptyState: React.FC = () => {
  return (
    <div className="text-center py-10">
      <h3 className="text-lg font-medium">
        Aucune donnée environnementale disponible
      </h3>
      <p className="text-gray-500 dark:text-gray-400 mt-2">
        Veuillez synchroniser les données ESG pour commencer.
      </p>
    </div>
  );
};

export default EmptyState;
