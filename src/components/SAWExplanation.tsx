import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calculator, CheckCircle, TrendingUp, Users } from "lucide-react";

const SAWExplanation = () => {
  const criteria = [
    { 
      name: "Nilai Akademik", 
      weight: "40%", 
      description: "Rata-rata nilai rapor atau ijazah terakhir",
      type: "benefit" 
    },
    { 
      name: "Tes Kemampuan", 
      weight: "30%", 
      description: "Hasil tes tertulis yang diadakan institusi",
      type: "benefit" 
    },
    { 
      name: "Pengalaman Organisasi", 
      weight: "20%", 
      description: "Pengalaman dalam organisasi dan kepemimpinan",
      type: "benefit" 
    },
    { 
      name: "Interview", 
      weight: "10%", 
      description: "Penilaian komunikasi dan motivasi",
      type: "benefit" 
    }
  ];

  const sawSteps = [
    {
      step: "1",
      title: "Normalisasi Matriks",
      description: "Mengubah nilai kriteria menjadi nilai yang dapat dibandingkan (0-1)"
    },
    {
      step: "2", 
      title: "Pembobotan",
      description: "Mengalikan nilai normalisasi dengan bobot masing-masing kriteria"
    },
    {
      step: "3",
      title: "Penjumlahan",
      description: "Menjumlahkan semua nilai yang telah dibobotkan untuk mendapat skor akhir"
    },
    {
      step: "4",
      title: "Perankingan",
      description: "Mengurutkan calon peserta didik berdasarkan skor tertinggi ke terendah"
    }
  ];

  return (
    <section id="seleksi" className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <Calculator className="h-16 w-16 text-primary mx-auto mb-4" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Algoritma Simple Additive Weighting (SAW)
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Metode pengambilan keputusan multi-kriteria yang transparan dan objektif 
              untuk menentukan calon peserta didik terbaik
            </p>
          </div>

          {/* Kriteria Penilaian */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
              Kriteria Penilaian
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {criteria.map((item, index) => (
                <Card key={index} className="shadow-card hover:shadow-elegant transition-shadow duration-300">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-lg">{item.name}</CardTitle>
                      <Badge variant="secondary" className="bg-gradient-secondary text-white">
                        {item.weight}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground mb-3">{item.description}</p>
                    <div className="flex items-center">
                      <TrendingUp className="h-4 w-4 text-accent mr-2" />
                      <span className="text-sm text-success font-medium">
                        Benefit Criteria
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Langkah-langkah SAW */}
          <div className="mb-16">
            <h3 className="text-2xl font-bold text-center mb-8 text-foreground">
              Tahapan Proses SAW
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {sawSteps.map((item, index) => (
                <Card key={index} className="relative shadow-card hover:shadow-elegant transition-all duration-300">
                  <CardHeader>
                    <div className="flex items-center mb-2">
                      <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-white font-bold mr-3">
                        {item.step}
                      </div>
                      <CardTitle className="text-lg">{item.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{item.description}</p>
                  </CardContent>
                  {index < sawSteps.length - 1 && (
                    <div className="hidden lg:block absolute -right-3 top-1/2 transform -translate-y-1/2">
                      <div className="w-6 h-0.5 bg-gradient-primary"></div>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </div>

          {/* Keunggulan SAW */}
          <Card className="bg-gradient-secondary/10 border-accent/20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-accent">
                <CheckCircle className="h-6 w-6" />
                Keunggulan Metode SAW
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <Users className="h-12 w-12 text-accent mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Objektif</h4>
                  <p className="text-sm text-muted-foreground">
                    Menghilangkan bias subjektif dalam penilaian
                  </p>
                </div>
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 text-accent mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Akurat</h4>
                  <p className="text-sm text-muted-foreground">
                    Menggunakan perhitungan matematis yang tepat
                  </p>
                </div>
                <div className="text-center">
                  <CheckCircle className="h-12 w-12 text-accent mx-auto mb-3" />
                  <h4 className="font-semibold text-foreground mb-2">Transparan</h4>
                  <p className="text-sm text-muted-foreground">
                    Proses penilaian dapat diaudit dan diverifikasi
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default SAWExplanation;