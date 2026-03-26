import { useState } from "react";
import { useQuery } from "react-query";
import axios from "axios";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Lock,
  Shield,
  AlertTriangle,
  Clock,
  Eye,
  EyeOff,
  LogIn,
  ShieldCheck,
  UserX,
} from "lucide-react";
import { useToast } from "@/Hooks/Ui/use-toast";
import { useCompanySelection } from "@/Hooks/Utility/use-Company-Selection";

const SECURITY_URL = `${import.meta.env.VITE_API_URL}/owner/owner-security`;

interface SecurityLog {
  type: string;
  description: string;
  timestamp: string;
  ip: string | null;
}

function logIcon(type: string) {
  if (type === "login") return <LogIn className="h-4 w-4 text-blue-500" />;
  if (type === "security_update") return <ShieldCheck className="h-4 w-4 text-amber-500" />;
  return <UserX className="h-4 w-4 text-muted-foreground" />;
}

export default function SecuritySettingsPage() {
  const { toast } = useToast();
  const { userId } = useCompanySelection();

  // Password change state
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [isChangingPassword, setIsChangingPassword] = useState(false);

  // 2FA
  const [isTogglingTwoFA, setIsTogglingTwoFA] = useState(false);

  // Fetch 2FA status
  const { data: twoFAData, refetch: refetch2FA } = useQuery(
    ["2faStatus", userId],
    async () => {
      const res = await axios.get(`${SECURITY_URL}/get-2fa-status?userId=${userId}`);
      return res.data;
    },
    { enabled: !!userId, retry: false }
  );
  const twoFAEnabled: boolean = twoFAData?.twoFAEnabled ?? false;

  // Fetch security logs
  const { data: logsData, isLoading: isLogsLoading } = useQuery(
    ["securityLogs", userId],
    async () => {
      const res = await axios.get(`${SECURITY_URL}/get-security-logs?userId=${userId}`);
      return res.data;
    },
    { enabled: !!userId, retry: false }
  );
  const securityLogs: SecurityLog[] = logsData?.logs ?? [];

  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!currentPassword || !newPassword || !confirmPassword) {
      toast({ title: "Champs requis", description: "Veuillez remplir tous les champs", variant: "destructive" });
      return;
    }
    if (newPassword !== confirmPassword) {
      toast({ title: "Erreur", description: "Les nouveaux mots de passe ne correspondent pas", variant: "destructive" });
      return;
    }
    if (newPassword.length < 8) {
      toast({ title: "Mot de passe trop court", description: "Minimum 8 caractères", variant: "destructive" });
      return;
    }

    setIsChangingPassword(true);
    try {
      await axios.put(`${SECURITY_URL}/change-owner-password`, {
        userId,
        currentPassword,
        newPassword,
      });
      toast({ title: "Succès", description: "Mot de passe modifié avec succès" });
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err: any) {
      const msg = err?.response?.data?.error ?? "Impossible de modifier le mot de passe";
      toast({ title: "Erreur", description: msg, variant: "destructive" });
    } finally {
      setIsChangingPassword(false);
    }
  };

  const handleToggle2FA = async (enabled: boolean) => {
    setIsTogglingTwoFA(true);
    try {
      await axios.put(`${SECURITY_URL}/enable-disable-2fa`, { userId, enabled });
      refetch2FA();
      toast({
        title: enabled ? "2FA activée" : "2FA désactivée",
        description: enabled
          ? "L'authentification à deux facteurs a été activée"
          : "L'authentification à deux facteurs a été désactivée",
      });
    } catch {
      toast({ title: "Erreur", description: "Impossible de modifier le paramètre 2FA", variant: "destructive" });
    } finally {
      setIsTogglingTwoFA(false);
    }
  };

  const handleDeleteProfile = async () => {
    try {
      await axios.delete(`${SECURITY_URL}/delete-profile`, { data: { userId } });
      toast({ title: "Compte désactivé", description: "Votre compte a été désactivé. Vous allez être déconnecté." });
    } catch {
      toast({ title: "Erreur", description: "Impossible de supprimer le profil", variant: "destructive" });
    }
  };

  return (
    <div className="mx-auto py-8 px-4 md:px-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold tracking-tight">Paramètres de sécurité</h1>
        <p className="text-muted-foreground mt-1">
          Gérez la sécurité de votre compte et vos préférences d'accès
        </p>
      </div>

      <div className="space-y-6">
        {/* Password Change */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Lock className="h-5 w-5 text-muted-foreground" />
              <CardTitle>Changer le mot de passe</CardTitle>
            </div>
            <CardDescription>
              Mettez à jour votre mot de passe pour sécuriser votre compte
            </CardDescription>
          </CardHeader>
          <form onSubmit={handleChangePassword}>
            <CardContent className="space-y-4">
              <div className="grid gap-2">
                <Label htmlFor="currentPassword">Mot de passe actuel</Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    type={showCurrent ? "text" : "password"}
                    value={currentPassword}
                    onChange={(e) => setCurrentPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowCurrent((v) => !v)}
                  >
                    {showCurrent ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="newPassword">Nouveau mot de passe</Label>
                <div className="relative">
                  <Input
                    id="newPassword"
                    type={showNew ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="••••••••"
                  />
                  <button
                    type="button"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    onClick={() => setShowNew((v) => !v)}
                  >
                    {showNew ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">Minimum 8 caractères</p>
              </div>

              <div className="grid gap-2">
                <Label htmlFor="confirmPassword">Confirmer le nouveau mot de passe</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isChangingPassword}>
                {isChangingPassword ? "Modification..." : "Modifier le mot de passe"}
              </Button>
            </CardFooter>
          </form>
        </Card>

        {/* 2FA */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Shield className="h-5 w-5 text-muted-foreground" />
              <CardTitle>Authentification à deux facteurs</CardTitle>
              <Badge variant="secondary" className="ml-auto">Bêta</Badge>
            </div>
            <CardDescription>
              Ajoutez une couche de sécurité supplémentaire à votre compte
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium">
                  {twoFAEnabled ? "2FA activée" : "2FA désactivée"}
                </p>
                <p className="text-xs text-muted-foreground">
                  {twoFAEnabled
                    ? "Votre compte est protégé par une authentification à deux facteurs"
                    : "Activez la 2FA pour renforcer la sécurité de votre compte"}
                </p>
              </div>
              <Switch
                checked={twoFAEnabled}
                onCheckedChange={handleToggle2FA}
                disabled={isTogglingTwoFA || !userId}
              />
            </div>
          </CardContent>
        </Card>

        {/* Security Logs */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <Clock className="h-5 w-5 text-muted-foreground" />
              <CardTitle>Journaux de sécurité</CardTitle>
            </div>
            <CardDescription>
              Historique des connexions et des activités de sécurité de votre compte
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLogsLoading ? (
              <div className="space-y-3">
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : securityLogs.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground">
                <Clock className="h-10 w-10 mb-3 opacity-40" />
                <p className="text-sm">Aucun journal de sécurité disponible pour le moment.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {securityLogs.map((log, i) => (
                  <div key={i} className="flex items-start gap-3 p-3 rounded-lg border bg-muted/30">
                    <div className="mt-0.5">{logIcon(log.type)}</div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">{log.description}</p>
                      <p className="text-xs text-muted-foreground">
                        {new Date(log.timestamp).toLocaleString("fr-FR")}
                        {log.ip ? ` — IP: ${log.ip}` : ""}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Danger Zone */}
        <Card className="border-destructive/50">
          <CardHeader>
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <CardTitle className="text-destructive">Zone dangereuse</CardTitle>
            </div>
            <CardDescription>Ces actions sont irréversibles. Procédez avec précaution.</CardDescription>
          </CardHeader>
          <CardContent>
            <Separator className="mb-4" />
            <div className="flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-sm font-medium">Supprimer le compte</p>
                <p className="text-xs text-muted-foreground">
                  Désactive définitivement votre compte et votre accès à toutes les entreprises que vous gérez.
                </p>
              </div>
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive" size="sm">Supprimer</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Êtes-vous absolument certain ?</AlertDialogTitle>
                    <AlertDialogDescription>
                      Cette action est irréversible. Votre compte et votre accès à toutes les entreprises seront
                      désactivés. Vous perdrez immédiatement l'accès à la plateforme.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Annuler</AlertDialogCancel>
                    <AlertDialogAction
                      className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                      onClick={handleDeleteProfile}
                    >
                      Supprimer définitivement
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
