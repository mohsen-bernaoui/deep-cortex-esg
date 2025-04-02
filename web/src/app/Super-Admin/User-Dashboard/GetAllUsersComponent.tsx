

import type React from "react";
import { useState } from "react";
import { CircleChevronDown, CircleChevronUp } from "lucide-react";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  TableHead,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { useGetAllUsers } from "@/hooks/Service/User/Use-User";

export interface User {
  firstname: string;
  lastname: string;
  email: string;
  role: string;
  phoneNumber?: string;
  address?: string;
  gender?: "Male" | "Female";
  dateofbirth?: string;
  occupation?: string;
  userDescription?: string;
  active: boolean;
  company?: string;
}

function GetAllUsersComponent() {
  const [filters, setFilters] = useState({
    email: "",
    phoneNumber: "",
    gender: "",
    company: "",
    active: "",
  });
  const [sortField, setSortField] = useState<keyof User>("lastname");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");

  // Fetch users
  const { data: users, isLoading, isError } = useGetAllUsers();

  // Handle filter changes
  const handleFilterChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  // Handle sorting logic
  const handleSort = (field: keyof User) => {
    if (field === sortField) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  // Filter users based on filters
  const filteredUsers = users?.filter((user: User) => {
    return (
      user.email.toLowerCase().includes(filters.email.toLowerCase()) &&
      (user.phoneNumber?.toString() ?? "").includes(filters.phoneNumber) &&
      (filters.gender === "" || user.gender === filters.gender) &&
      (filters.company === "" || user.company === filters.company) &&
      (filters.active === "" || user.active.toString() === filters.active)
    );
  });

  // Sort users based on sorting logic
  const sortedUsers = filteredUsers?.sort((a: User, b: User) => {
    if (a[sortField] !== undefined && b[sortField] !== undefined) {
      if (a[sortField] < b[sortField]) return sortDirection === "asc" ? -1 : 1;
      if (a[sortField] !== undefined && b[sortField] !== undefined) {
        if (a[sortField] > b[sortField])
          return sortDirection === "asc" ? 1 : -1;
      }
    }
    return 0;
  });

  return (
    <div className="bg-white shadow sm:rounded-lg">
      <div className="px-4 py-5 sm:p-6">
        <h3 className="text-lg leading-6 font-medium text-gray-900">
          Liste des utilisateurs
        </h3>
        <div className="mt-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            <div>
              <Label
                htmlFor="email"
                className="block text-sm font-medium text-gray-700"
              >
                Email
              </Label>
              <Input
                type="text"
                name="email"
                id="email"
                value={filters.email}
                onChange={handleFilterChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <Label
                htmlFor="phoneNumber"
                className="block text-sm font-medium text-gray-700"
              >
                Numéro de téléphone
              </Label>
              <Input
                type="text"
                name="phoneNumber"
                id="phoneNumber"
                value={filters.phoneNumber}
                onChange={handleFilterChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <Label
                htmlFor="gender"
                className="block text-sm font-medium text-gray-700"
              >
                Genre
              </Label>
              <Select
                name="gender"
                id="gender"
                value={filters.gender}
                onChange={handleFilterChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Male" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Tous</SelectItem>
                  <SelectItem value="Male">Homme</SelectItem>
                  <SelectItem value="Female">Femme</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label
                htmlFor="company"
                className="block text-sm font-medium text-gray-700"
              >
                Entreprise
              </Label>
              <Input
                type="text"
                name="company"
                id="company"
                value={filters.company}
                onChange={handleFilterChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              />
            </div>
            <div>
              <Label
                htmlFor="active"
                className="block text-sm font-medium text-gray-700"
              >
                Statut
              </Label>
              <Select
                name="active"
                id="active"
                value={filters.active}
                onChange={handleFilterChange}
                className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="true" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">Tous</SelectItem>
                  <SelectItem value="true">Actif</SelectItem>
                  <SelectItem value="false">Inactif</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
        {isLoading ? (
          <div className="mt-6 text-center">Chargement des utilisateurs...</div>
        ) : isError ? (
          <div className="mt-6 text-center text-red-600">
            Une erreur est survenue lors du chargement des utilisateurs.
          </div>
        ) : (
          <div className="mt-6 flex flex-col">
            <div className="-my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
              <div className="py-2 align-middle inline-block min-w-full sm:px-6 lg:px-8">
                <div className="shadow overflow-hidden border-b border-gray-200 sm:rounded-lg">
                  <Table className="min-w-full divide-y divide-gray-200">
                    <TableHeader className="bg-gray-50">
                      <TableRow>
                        {[
                          "lastname",
                          "firstname",
                          "email",
                          "role",
                          "active",
                        ].map((field) => (
                          <TableHead
                            key={field}
                            scope="col"
                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer"
                            onClick={() => handleSort(field as keyof User)}
                          >
                            {field.charAt(0).toUpperCase() + field.slice(1)}
                            {sortField === field &&
                              (sortDirection === "asc" ? (
                                <CircleChevronUp className="inline-block w-4 h-4 ml-1" />
                              ) : (
                                <CircleChevronDown className="inline-block w-4 h-4 ml-1" />
                              ))}
                          </TableHead>
                        ))}
                      </TableRow>
                    </TableHeader>
                    <TableBody className="bg-white divide-y divide-gray-200">
                      {sortedUsers?.map((user: User) => (
                        <TableRow key={user.email} className="hover:bg-gray-50">
                          <TableCell className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                            {user.lastname}
                          </TableCell>
                          <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.firstname}
                          </TableCell>
                          <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.email}
                          </TableCell>
                          <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            {user.role}
                          </TableCell>
                          <TableCell className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                            <span
                              className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                user.active
                                  ? "bg-green-100 text-green-800"
                                  : "bg-red-100 text-red-800"
                              }`}
                            >
                              {user.active ? "Actif" : "Inactif"}
                            </span>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default GetAllUsersComponent;
