import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { GraduationCap, Users, FileText, BarChart3, LogOut } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Sample data for demonstration
  const registrations = [
    {
      id: 1,
      nama: "Ahmad Rizki",
      email: "ahmad@email.com",
      nilaiMatematika: 85,
      nilaiBahasaIndonesia: 90,
      nilaiIPA: 88,
      totalSkor: 87.67,
      status: "Diterima"
    },
    {
      id: 2,
      nama: "Siti Aminah",
      email: "siti@email.com",
      nilaiMatematika: 78,
      nilaiBahasaIndonesia: 85,
      nilaiIPA: 80,
      totalSkor: 81.00,
      status: "Diterima"
    },
    {
      id: 3,
      nama: "Budi Santoso",
      email: "budi@email.com",
      nilaiMatematika: 70,
      nilaiBahasaIndonesia: 75,
      nilaiIPA: 72,
      totalSkor: 72.33,
      status: "Tidak Diterima"
    }
  ];

  useEffect(() => {
    const adminStatus = localStorage.getItem("adminLoggedIn");
    if (adminStatus === "true") {
      setIsLoggedIn(true);
    } else {
      navigate("/admin-login");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    toast.success("Logout berhasil!");
    navigate("/");
  };

  if (!isLoggedIn) {
    return null; // Will redirect to login
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <GraduationCap className="h-8 w-8 text-primary" />
              <div>
                <h1 className="text-xl font-bold text-foreground">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">SKB Ujung Pandang</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleLogout}
              className="flex items-center space-x-2"
            >
              <LogOut className="h-4 w-4" />
              <span>Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Total Pendaftar
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">127</div>
              <p className="text-xs text-muted-foreground">+12 dari minggu lalu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Diterima
              </CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">85</div>
              <p className="text-xs text-muted-foreground">66.9% dari total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Tidak Diterima
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">42</div>
              <p className="text-xs text-muted-foreground">33.1% dari total</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                Rata-rata Skor SAW
              </CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-foreground">82.4</div>
              <p className="text-xs text-muted-foreground">Skor keseluruhan</p>
            </CardContent>
          </Card>
        </div>

        {/* Registrations Table */}
        <Card>
          <CardHeader>
            <CardTitle>Data Pendaftaran Siswa</CardTitle>
            <CardDescription>
              Hasil seleksi menggunakan algoritma Simple Additive Weighting (SAW)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Matematika</TableHead>
                  <TableHead>Bahasa Indonesia</TableHead>
                  <TableHead>IPA</TableHead>
                  <TableHead>Skor SAW</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {registrations.map((registration) => (
                  <TableRow key={registration.id}>
                    <TableCell className="font-medium">{registration.nama}</TableCell>
                    <TableCell>{registration.email}</TableCell>
                    <TableCell>{registration.nilaiMatematika}</TableCell>
                    <TableCell>{registration.nilaiBahasaIndonesia}</TableCell>
                    <TableCell>{registration.nilaiIPA}</TableCell>
                    <TableCell className="font-mono">{registration.totalSkor}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={registration.status === "Diterima" ? "default" : "destructive"}
                        className={registration.status === "Diterima" 
                          ? "bg-green-600 hover:bg-green-700" 
                          : ""
                        }
                      >
                        {registration.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;