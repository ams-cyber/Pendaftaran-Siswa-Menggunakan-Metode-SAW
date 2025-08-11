import { Button } from "@/components/ui/button";
import { GraduationCap, Users, FileText, BarChart3 } from "lucide-react";

const Navigation = () => {
  return (
    <nav className="bg-card/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <div className="hidden sm:block">
              <h1 className="font-bold text-lg text-primary">SKB Ujung Pandang</h1>
              <p className="text-xs text-muted-foreground">Sistem Pendaftaran Siswa</p>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-6">
            <a href="#beranda" className="text-foreground hover:text-primary transition-colors duration-300">
              Beranda
            </a>
            <a href="#pendaftaran" className="text-foreground hover:text-primary transition-colors duration-300">
              Pendaftaran
            </a>
            <a href="#seleksi" className="text-foreground hover:text-primary transition-colors duration-300">
              Seleksi SAW
            </a>
            <a href="#hasil" className="text-foreground hover:text-primary transition-colors duration-300">
              Hasil
            </a>
          </div>

          <div className="flex items-center space-x-2">
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => window.location.href = '/admin-login'}
            >
              Login Admin
            </Button>
            <Button 
              size="sm" 
              className="bg-gradient-primary"
              onClick={() => {
                const element = document.getElementById('pendaftaran');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Daftar Siswa
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;