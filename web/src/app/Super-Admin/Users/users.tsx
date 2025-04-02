import { useState } from "react";
import { Edit, Pause, Search, Trash, User } from "lucide-react";
import { DataTable } from "../Components/data-table";
import { Modal } from "../Components/modal";
import type { UserType } from "../Types/index";
import { mockUsers, mockCompanies } from "../mock-data";

export function Users() {
  const [userModalOpen, setUserModalOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState<UserType | null>(null);
  const users = mockUsers;
  const companies = mockCompanies;

  const openUserModal = (user: UserType) => {
    setSelectedUser({ ...user });
    setUserModalOpen(true);
  };

  const getRoleBadgeClass = (role: string) => {
    switch (role) {
      case "owner":
        return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400";
      case "employee":
        return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400";
      case "superadmin":
        return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400";
      default:
        return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400";
    }
  };

  const getRoleLabel = (role: string) => {
    switch (role) {
      case "owner":
        return "Propriétaire";
      case "employee":
        return "Employé";
      case "superadmin":
        return "Superadmin";
      default:
        return "En attente";
    }
  };

  const userColumns = [
    {
      header: "Utilisateur",
      accessor: "user",
      cell: (row: UserType) => (
        <div className="flex items-center">
          <div className="flex-shrink-0 h-10 w-10">
            <div className="h-10 w-10 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
              <User className="h-6 w-6 text-gray-500 dark:text-gray-400" />
            </div>
          </div>
          <div className="ml-4">
            <div className="text-sm font-medium text-gray-900 dark:text-white">
              {row.firstname} {row.lastname}
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">
              {row.occupation || "Non spécifié"}
            </div>
          </div>
        </div>
      ),
    },
    { header: "Email", accessor: "email" },
    {
      header: "Rôle",
      accessor: "role",
      cell: (row: UserType) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getRoleBadgeClass(
            row.role
          )}`}
        >
          {getRoleLabel(row.role)}
        </span>
      ),
    },
    {
      header: "Entreprise",
      accessor: "company",
      cell: (row: UserType) => <span>{row.company || "Non affilié"}</span>,
    },
    {
      header: "Statut",
      accessor: "active",
      cell: (row: UserType) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
            row.active
              ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
              : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
          }`}
        >
          {row.active ? "Actif" : "Inactif"}
        </span>
      ),
    },
    {
      header: "Actions",
      accessor: "actions",
      cell: (row: UserType) => (
        <div className="flex space-x-2">
          <button
            onClick={() => openUserModal(row)}
            className="text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-300"
          >
            <Edit className="w-5 h-5" />
          </button>
          <button className="text-yellow-600 dark:text-yellow-400 hover:text-yellow-800 dark:hover:text-yellow-300">
            <Pause className="w-5 h-5" />
          </button>
          <button className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300">
            <Trash className="w-5 h-5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Gestion des utilisateurs
        </h1>
        <div className="flex space-x-2">
          <div className="relative">
            <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher..."
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-600 focus:border-transparent"
            />
          </div>
          <select className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 dark:focus:ring-primary-600 focus:border-transparent">
            <option value="all">Tous les rôles</option>
            <option value="owner">Propriétaire</option>
            <option value="employee">Employé</option>
            <option value="pending">En attente</option>
            <option value="superadmin">Superadmin</option>
          </select>
        </div>
      </div>

      <DataTable columns={userColumns} data={users} />

      {selectedUser && (
        <Modal
          isOpen={userModalOpen}
          onClose={() => setUserModalOpen(false)}
          title="Modifier l'utilisateur"
          footer={
            <div className="flex justify-end space-x-2">
              <button
                onClick={() => setUserModalOpen(false)}
                className="px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-300 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600"
              >
                Annuler
              </button>
              <button className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700">
                Enregistrer
              </button>
            </div>
          }
        >
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Prénom
              </label>
              <input
                type="text"
                value={selectedUser.firstname}
                onChange={(e) =>
                  setSelectedUser({
                    ...selectedUser,
                    firstname: e.target.value,
                  })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Nom
              </label>
              <input
                type="text"
                value={selectedUser.lastname}
                onChange={(e) =>
                  setSelectedUser({ ...selectedUser, lastname: e.target.value })
                }
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Email
            </label>
            <input
              type="email"
              value={selectedUser.email}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, email: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Rôle
            </label>
            <select
              value={selectedUser.role}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, role: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="pending">En attente</option>
              <option value="employee">Employé</option>
              <option value="owner">Propriétaire</option>
              <option value="superadmin">Superadmin</option>
            </select>
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Entreprise
            </label>
            <select
              value={selectedUser.companyId || ""}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, companyId: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white"
            >
              <option value="">Non affilié</option>
              {companies.map((company) => (
                <option key={company._id} value={company._id}>
                  {company.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-center mb-4">
            <input
              type="checkbox"
              id="active"
              checked={selectedUser.active}
              onChange={(e) =>
                setSelectedUser({ ...selectedUser, active: e.target.checked })
              }
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label
              htmlFor="active"
              className="ml-2 block text-sm text-gray-700 dark:text-gray-300"
            >
              Compte actif
            </label>
          </div>
        </Modal>
      )}
    </div>
  );
}
