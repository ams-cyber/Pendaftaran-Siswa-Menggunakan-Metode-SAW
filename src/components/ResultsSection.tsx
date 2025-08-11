import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Search, Trophy, Medal, Award, Download } from "lucide-react";

interface Student {
  id: string;
  nama: string;
  nilaiAkademik: number;
  tesKemampuan: number;
  pengalamanOrganisasi: number;
  interview: number;
  skorSAW: number;
  ranking: number;
  status: "diterima" | "cadangan" | "ditolak";
}

const mockResults: Student[] = [
  {
    id: "001",
    nama: "Ahmad Rizki Pratama",
    nilaiAkademik: 87.5,
    tesKemampuan: 92.0,
    pengalamanOrganisasi: 85.0,
    interview: 88.0,
    skorSAW: 88.8,
    ranking: 1,
    status: "diterima"
  },
  {
    id: "002", 
    nama: "Siti Nurhaliza",
    nilaiAkademik: 90.0,
    tesKemampuan: 85.5,
    pengalamanOrganisasi: 82.0,
    interview: 90.0,
    skorSAW: 87.2,
    ranking: 2,
    status: "diterima"
  },
  {
    id: "003",
    nama: "Budi Santoso",
    nilaiAkademik: 82.0,
    tesKemampuan: 88.0,
    pengalamanOrganisasi: 90.0,
    interview: 85.0,
    skorSAW: 86.4,
    ranking: 3,
    status: "diterima"
  },
  {
    id: "004",
    nama: "Maya Sari Dewi",
    nilaiAkademik: 85.0,
    tesKemampuan: 87.0,
    pengalamanOrganisasi: 78.0,
    interview: 92.0,
    skorSAW: 85.6,
    ranking: 4,
    status: "cadangan"
  },
  {
    id: "005",
    nama: "Andi Wijaya",
    nilaiAkademik: 80.0,
    tesKemampuan: 83.0,
    pengalamanOrganisasi: 88.0,
    interview: 82.0,
    skorSAW: 82.8,
    ranking: 5,
    status: "cadangan"
  }
];

const ResultsSection = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredResults, setFilteredResults] = useState(mockResults);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    const filtered = mockResults.filter(student =>
      student.nama.toLowerCase().includes(query.toLowerCase()) ||
      student.id.includes(query)
    );
    setFilteredResults(filtered);
  };

  const getRankingIcon = (ranking: number) => {
    switch (ranking) {
      case 1:
        return <Trophy className="h-6 w-6 text-yellow-500" />;
      case 2:
        return <Medal className="h-6 w-6 text-gray-400" />;
      case 3:
        return <Award className="h-6 w-6 text-amber-600" />;
      default:
        return <div className="w-6 h-6 rounded-full bg-muted flex items-center justify-center text-sm font-bold">{ranking}</div>;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "diterima":
        return <Badge className="bg-success text-success-foreground">Diterima</Badge>;
      case "cadangan":
        return <Badge variant="secondary">Cadangan</Badge>;
      case "ditolak":
        return <Badge variant="destructive">Ditolak</Badge>;
      default:
        return <Badge variant="outline">-</Badge>;
    }
  };

  return (
    <section id="hasil" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <Trophy className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Hasil Seleksi SAW
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Perankingan calon peserta didik berdasarkan algoritma Simple Additive Weighting
            </p>
          </div>

          {/* Search and Filter */}
          <Card className="mb-8 shadow-card">
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row gap-4 items-end">
                <div className="flex-1">
                  <Label htmlFor="search">Cari Nama atau ID</Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="search"
                      placeholder="Masukkan nama atau ID calon siswa..."
                      value={searchQuery}
                      onChange={(e) => handleSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Button variant="outline" className="flex items-center gap-2">
                  <Download className="h-4 w-4" />
                  Export PDF
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Results Table */}
          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle>Perankingan Hasil Seleksi</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="text-left py-3 px-2">Rank</th>
                      <th className="text-left py-3 px-2">ID</th>
                      <th className="text-left py-3 px-2">Nama</th>
                      <th className="text-center py-3 px-2">Nilai Akademik</th>
                      <th className="text-center py-3 px-2">Tes Kemampuan</th>
                      <th className="text-center py-3 px-2">Pengalaman Org.</th>
                      <th className="text-center py-3 px-2">Interview</th>
                      <th className="text-center py-3 px-2">Skor SAW</th>
                      <th className="text-center py-3 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredResults.map((student, index) => (
                      <tr key={student.id} className={`border-b border-border hover:bg-muted/50 ${index < 3 ? 'bg-accent/5' : ''}`}>
                        <td className="py-4 px-2">
                          <div className="flex items-center gap-2">
                            {getRankingIcon(student.ranking)}
                            <span className="font-bold">#{student.ranking}</span>
                          </div>
                        </td>
                        <td className="py-4 px-2 font-mono text-sm">{student.id}</td>
                        <td className="py-4 px-2 font-medium">{student.nama}</td>
                        <td className="py-4 px-2 text-center">{student.nilaiAkademik}</td>
                        <td className="py-4 px-2 text-center">{student.tesKemampuan}</td>
                        <td className="py-4 px-2 text-center">{student.pengalamanOrganisasi}</td>
                        <td className="py-4 px-2 text-center">{student.interview}</td>
                        <td className="py-4 px-2 text-center">
                          <span className="font-bold text-primary text-lg">
                            {student.skorSAW}
                          </span>
                        </td>
                        <td className="py-4 px-2 text-center">
                          {getStatusBadge(student.status)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {filteredResults.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">Tidak ada data yang ditemukan</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Statistics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            <Card className="shadow-card">
              <CardContent className="p-6 text-center">
                <Trophy className="h-12 w-12 text-success mx-auto mb-3" />
                <h3 className="text-2xl font-bold text-foreground mb-1">15</h3>
                <p className="text-muted-foreground">Diterima</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardContent className="p-6 text-center">
                <Medal className="h-12 w-12 text-secondary mx-auto mb-3" />
                <h3 className="text-2xl font-bold text-foreground mb-1">10</h3>
                <p className="text-muted-foreground">Cadangan</p>
              </CardContent>
            </Card>
            
            <Card className="shadow-card">
              <CardContent className="p-6 text-center">
                <Award className="h-12 w-12 text-destructive mx-auto mb-3" />
                <h3 className="text-2xl font-bold text-foreground mb-1">25</h3>
                <p className="text-muted-foreground">Total Pendaftar</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ResultsSection;