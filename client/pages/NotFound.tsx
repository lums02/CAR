import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Header } from "@/components/Header";
import { AlertCircle } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <>
      <Header />
      
      <section className="min-h-[600px] flex items-center justify-center bg-gradient-to-br from-secondary/50 to-secondary/30 px-4">
        <div className="text-center max-w-2xl">
          <div className="flex justify-center mb-8">
            <div className="bg-red-100 p-6 rounded-2xl">
              <AlertCircle className="text-red-500" size={80} />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold text-primary mb-4">
            404
          </h1>
          
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            Page Non Trouvée
          </h2>
          
          <p className="text-lg text-muted-foreground mb-8">
            Désolé, la page que vous recherchez n'existe pas ou a été déplacée.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="btn-primary"
            >
              Retour à l'Accueil
            </Link>
            <Link
              to="/services"
              className="bg-secondary text-secondary-foreground hover:bg-gray-100 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              Voir nos Services
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-primary text-white py-8 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center text-blue-100 text-sm">
          <p>&copy; 2024 CarShine. Tous droits réservés.</p>
        </div>
      </footer>
    </>
  );
};

export default NotFound;
