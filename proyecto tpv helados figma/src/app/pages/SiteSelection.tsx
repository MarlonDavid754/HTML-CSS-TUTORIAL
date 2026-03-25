import { Store, MapPin, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router';
import { useApp, SITES } from '../context/AppContext';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';

export default function SiteSelection() {
  const navigate = useNavigate();
  const { setCurrentSite } = useApp();

  const handleSelectSite = (site: typeof SITES[0]) => {
    setCurrentSite(site);
    navigate('/tpv');
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-primary rounded-3xl mb-6 shadow-[var(--shadow-lg)]">
            <Store className="w-12 h-12 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-foreground mb-2">Sistema TPV Heladería</h1>
          <p className="text-lg text-muted-foreground">Selecciona la sede para comenzar</p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {SITES.map((site) => (
            <Card
              key={site.id}
              className="hover:shadow-[var(--shadow-lg)] transition-all duration-300 cursor-pointer group hover:scale-[1.02] shadow-[var(--shadow-md)]"
              onClick={() => handleSelectSite(site)}
            >
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-xl mb-2 text-foreground">{site.name}</CardTitle>
                    <CardDescription className="flex items-start gap-2 text-muted-foreground">
                      <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                      <span>{site.address}</span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <Button 
                  className="w-full group-hover:shadow-[var(--shadow-md)] transition-all rounded-xl"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleSelectSite(site);
                  }}
                >
                  Seleccionar
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-8 text-center">
          <Button
            variant="outline"
            onClick={() => navigate('/admin')}
            className="gap-2 rounded-xl shadow-[var(--shadow-sm)] hover:shadow-[var(--shadow-md)] transition-all"
          >
            <Store className="w-4 h-4" />
            Acceder como Administrador
          </Button>
        </div>
      </div>
    </div>
  );
}