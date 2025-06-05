import type { UserWithInfo } from "./types"
import { format, subDays, isAfter,parseISO, eachDayOfInterval, isSameDay } from "date-fns"
import { fr } from 'date-fns/locale'
export function calculateUserStats(users: UserWithInfo[]) {
  const totalUsers = users.length
  const activeUsers = users.filter((user) => user.User.Active).length
  const pendingUsers = users.filter((user) => user.User.Role === "pending").length
  const adminUsers = users.filter((user) => user.User.Role === "superadmin").length

  // Calcul des nouveaux utilisateurs ce mois
  const oneMonthAgo = subDays(new Date(), 30)
  const newUsersThisMonth = users.filter((user) => isAfter(new Date(user.User.createdAt), oneMonthAgo)).length

  // Répartition par rôle
  const roleDistribution = {
    superadmin: users.filter((u) => u.User.Role === "superadmin").length,
    owner: users.filter((u) => u.User.Role === "owner").length,
    employee: users.filter((u) => u.User.Role === "employee").length,
    pending: users.filter((u) => u.User.Role === "pending").length,
  }

  // Répartition géographique
  const countries = users.reduce(
    (acc, user) => {
      const country = user.UserInformation?.Address?.Country || "Non renseigné"
      acc[country] = (acc[country] || 0) + 1
      return acc
    },
    {} as Record<string, number>,
  )

  // Activité des 7 derniers jours
  const weeklyActivity = Array.from({ length: 7 }, (_, i) => {
    const date = subDays(new Date(), 6 - i)
    const dayUsers = users.filter((user) => {
      if (!user.User.LastLogin) return false
      const loginDate = new Date(user.User.LastLogin)
      return format(loginDate, "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
    }).length

    return {
      day: format(date, "EEE", { locale: fr }), // Add locale here
      connections: dayUsers,
    }
  })

  // Croissance mensuelle (simulation basée sur les données)
  const monthlyGrowth = Array.from({ length: 12 }, (_, i) => {
    const monthsAgo = 11 - i
    const targetDate = subDays(new Date(), monthsAgo * 30)
    const usersUntilDate = users.filter((user) => new Date(user.User.createdAt) <= targetDate).length

    return {
      month: format(targetDate, "MMM", { locale: fr }), // Add locale here
      users: Math.max(usersUntilDate, Math.floor((totalUsers * (i + 1)) / 12)),
      newUsers: Math.floor(Math.random() * 50) + 10,
    }
  })
  // Calculate daily growth from earliest to today
  const userCreationDates = users.map(user => parseISO(user.User.createdAt))
  const earliestDate = new Date(Math.min(...userCreationDates.map(date => date.getTime())))
  const today = new Date()
  
  const allDays = eachDayOfInterval({ start: earliestDate, end: today })
  
  const dailyGrowth = allDays.map(day => {
    const usersUntilDate = users.filter(user => 
      parseISO(user.User.createdAt) <= day
    ).length
    
    // Calculate new users for this specific day
    const newUsers = users.filter(user => 
      isSameDay(parseISO(user.User.createdAt), day)
    ).length

    return {
      date: day,
      dayLabel: format(day, "d MMM", { locale: fr }),
      users: usersUntilDate,
      newUsers: newUsers
    }
  })

  return {
    totalUsers,
    activeUsers,
    pendingUsers,
    adminUsers,
    newUsersThisMonth,
    roleDistribution,
    countries,
    weeklyActivity,
    monthlyGrowth,
    dailyGrowth,
  }
}

export function formatUserName(user: UserWithInfo): string {
  if (user.UserInformation) {
    return `${user.UserInformation.Firstname} ${user.UserInformation.Lastname}`
  }
  return user.User.Email.split("@")[0]
}

export function getInitials(user: UserWithInfo): string {
  if (user.UserInformation) {
    return `${user.UserInformation.Firstname[0]}${user.UserInformation.Lastname[0]}`
  }
  const emailName = user.User.Email.split("@")[0]
  return emailName.slice(0, 2).toUpperCase()
}
