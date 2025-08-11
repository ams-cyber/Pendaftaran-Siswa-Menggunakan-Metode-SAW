import { GraduationCap, MapPin, Phone, Mail, Globe } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8" />
              <div>
                <h3 className="font-bold text-xl">SKB Ujung Pandang</h3>
                <p className="text-sm text-primary-foreground/80">Sanggar Kegiatan Belajar</p>
              </div>
            </div>
            <p className="text-primary-foreground/90 mb-4 max-w-md">
              Lembaga pendidikan yang berkomitmen mengembangkan potensi peserta didik 
              melalui sistem seleksi yang transparan dan objektif menggunakan algoritma SAW.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-primary-foreground/80" />
                <span className="text-sm">Jl. XXX No.XX, Ujung Pandang, Makassar</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-primary-foreground/80" />
                <span className="text-sm">+62 411 123456</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-primary-foreground/80" />
                <span className="text-sm">info@skbujungpandang.sch.id</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Menu Utama</h4>
            <ul className="space-y-2">
              <li>
                <a href="#beranda" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#pendaftaran" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Pendaftaran
                </a>
              </li>
              <li>
                <a href="#seleksi" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Metode SAW
                </a>
              </li>
              <li>
                <a href="#hasil" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Hasil Seleksi
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Informasi</h4>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Syarat & Ketentuan
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Panduan Pendaftaran
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors">
                  Kontak
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-primary-foreground/20 my-8" />
        
        <div className="flex flex-col md:flex-row justify-between items-center">
          <p className="text-primary-foreground/80 text-sm">
            © 2025 AMS. Semua hak cipta dilindungi.
          </p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <Globe className="h-4 w-4 text-primary-foreground/80" />
            <span className="text-sm text-primary-foreground/80">
              Powered by AMS Algorithm
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;