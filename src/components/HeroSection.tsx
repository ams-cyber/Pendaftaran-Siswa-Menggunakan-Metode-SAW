import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { GraduationCap, Users, Award, TrendingUp } from "lucide-react";
import heroImage from "@/assets/hero-education.jpg";

const HeroSection = () => {
  return (
    <section id="beranda" className="relative min-h-screen bg-gradient-hero">
      <div className="absolute inset-0 bg-gradient-hero opacity-90"></div>
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>
      
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Sistem Informasi Pendaftaran
            <span className="block text-secondary">Peserta Didik Baru</span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 text-white/90 max-w-3xl mx-auto">
            Sanggar Kegiatan Belajar Ujung Pandang menggunakan algoritma Simple Additive Weighting (SAW) 
            untuk seleksi peserta didik baru yang transparan dan objektif.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-4">
              Daftar Sekarang
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-primary">
              Pelajari Seleksi SAW
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            <Card className="bg-card/95 backdrop-blur-sm border-white/20 shadow-card">
              <CardContent className="p-6 text-center">
                <Users className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">500+</h3>
                <p className="text-muted-foreground">Siswa Terdaftar</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/95 backdrop-blur-sm border-white/20 shadow-card">
              <CardContent className="p-6 text-center">
                <Award className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">95%</h3>
                <p className="text-muted-foreground">Tingkat Kelulusan</p>
              </CardContent>
            </Card>
            
            <Card className="bg-card/95 backdrop-blur-sm border-white/20 shadow-card">
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-12 w-12 text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-foreground mb-2">A</h3>
                <p className="text-muted-foreground">Akreditasi</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;