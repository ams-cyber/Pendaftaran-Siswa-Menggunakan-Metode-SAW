import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { FileText, User, GraduationCap } from "lucide-react";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    nama: "",
    email: "",
    telepon: "",
    alamat: "",
    tanggalLahir: "",
    jenisKelamin: "",
    pendidikanTerakhir: "",
    nilaiRapor: "",
    pengalamanOrganisasi: "",
    motivasi: ""
  });

  const { toast } = useToast();

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Pendaftaran Berhasil!",
      description: "Data Anda telah disimpan dan akan diproses menggunakan algoritma SAW.",
      variant: "default",
    });
  };

  return (
    <section id="pendaftaran" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <FileText className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Formulir Pendaftaran
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Lengkapi data diri Anda untuk mengikuti proses seleksi menggunakan algoritma SAW
            </p>
          </div>

          <Card className="shadow-elegant">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-primary" />
                Data Calon Peserta Didik
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="nama">Nama Lengkap *</Label>
                    <Input
                      id="nama"
                      value={formData.nama}
                      onChange={(e) => handleInputChange("nama", e.target.value)}
                      placeholder="Masukkan nama lengkap"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="nama@email.com"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="telepon">No. Telepon *</Label>
                    <Input
                      id="telepon"
                      value={formData.telepon}
                      onChange={(e) => handleInputChange("telepon", e.target.value)}
                      placeholder="08xxxxxxxxxx"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="tanggalLahir">Tanggal Lahir *</Label>
                    <Input
                      id="tanggalLahir"
                      type="date"
                      value={formData.tanggalLahir}
                      onChange={(e) => handleInputChange("tanggalLahir", e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="jenisKelamin">Jenis Kelamin *</Label>
                    <Select onValueChange={(value) => handleInputChange("jenisKelamin", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jenis kelamin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="laki-laki">Laki-laki</SelectItem>
                        <SelectItem value="perempuan">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="pendidikanTerakhir">Pendidikan Terakhir *</Label>
                    <Select onValueChange={(value) => handleInputChange("pendidikanTerakhir", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih pendidikan terakhir" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="sd">SD/MI</SelectItem>
                        <SelectItem value="smp">SMP/MTs</SelectItem>
                        <SelectItem value="sma">SMA/SMK/MA</SelectItem>
                        <SelectItem value="diploma">Diploma</SelectItem>
                        <SelectItem value="sarjana">Sarjana</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="nilaiRapor">Rata-rata Nilai Rapor *</Label>
                    <Input
                      id="nilaiRapor"
                      type="number"
                      step="0.1"
                      min="0"
                      max="100"
                      value={formData.nilaiRapor}
                      onChange={(e) => handleInputChange("nilaiRapor", e.target.value)}
                      placeholder="Contoh: 85.5"
                      required
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="pengalamanOrganisasi">Pengalaman Organisasi</Label>
                    <Select onValueChange={(value) => handleInputChange("pengalamanOrganisasi", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih pengalaman organisasi" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="tidak-ada">Tidak Ada</SelectItem>
                        <SelectItem value="sekolah">Organisasi Sekolah</SelectItem>
                        <SelectItem value="daerah">Organisasi Daerah</SelectItem>
                        <SelectItem value="nasional">Organisasi Nasional</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="alamat">Alamat Lengkap *</Label>
                  <Textarea
                    id="alamat"
                    value={formData.alamat}
                    onChange={(e) => handleInputChange("alamat", e.target.value)}
                    placeholder="Masukkan alamat lengkap"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="motivasi">Motivasi Bergabung</Label>
                  <Textarea
                    id="motivasi"
                    value={formData.motivasi}
                    onChange={(e) => handleInputChange("motivasi", e.target.value)}
                    placeholder="Jelaskan motivasi Anda bergabung di SKB Ujung Pandang"
                  />
                </div>
                
                <div className="flex justify-end space-x-4 pt-6">
                  <Button type="button" variant="outline">
                    Reset Form
                  </Button>
                  <Button type="submit" variant="hero" className="px-8">
                    Kirim Pendaftaran
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default RegistrationForm;