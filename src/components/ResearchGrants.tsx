import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { DollarSign, Calendar, User, CheckCircle, Clock, Users } from "lucide-react";

const ResearchGrants = () => {
  const fundedProject = {
    title: "Robot Navigation in Dynamic Environments",
    agency: "ARTPARK (PVT)",
    duration: "Aug 2021 – July 2022", 
    grant: "₹1.8 Lakhs + ₹10,000/month stipend for UG students",
    pi: "Dr. Ananda M",
    status: "Completed"
  };

  const upcomingGrant = {
    title: "Diagnostic Center Automation using Sample Sorting",
    agency: "VGST – Grants for Research Excellence (GRE)",
    pi: "Prof. Prahlad",
    copi: "Dr. Ananda M", 
    grant: "₹6.5 Lakhs",
    presentation: "Jan 2025",
    status: "Shortlisted"
  };

  return (
    <section id="research-grants" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Research Grants & Funding
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            External funding and research support driving innovation at IoT Maker's Space
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Funded Project */}
          <Card className="tech-card border-accent/20 bg-gradient-card group hover:glow-effect">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCircle className="h-6 w-6 text-accent" />
                  <Badge className="bg-accent text-accent-foreground">
                    Funded Project
                  </Badge>
                </div>
                <DollarSign className="h-8 w-8 text-tech-green" />
              </div>
              <CardTitle className="text-2xl leading-tight group-hover:text-secondary transition-colors duration-300">
                {fundedProject.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-muted-foreground">Agency:</span>
                    <p className="text-card-foreground font-medium">{fundedProject.agency}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-muted-foreground">Duration:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-3 w-3 text-accent" />
                      <p className="text-card-foreground">{fundedProject.duration}</p>
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold text-muted-foreground">Principal Investigator:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <User className="h-3 w-3 text-accent" />
                      <p className="text-card-foreground font-medium">{fundedProject.pi}</p>
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold text-muted-foreground">Status:</span>
                    <Badge variant="outline" className="border-accent text-accent mt-1">
                      {fundedProject.status}
                    </Badge>
                  </div>
                </div>
                
                <div className="bg-accent/10 p-4 rounded-lg border border-accent/20">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-4 w-4 text-accent" />
                    <span className="font-semibold text-accent">Grant Amount</span>
                  </div>
                  <p className="text-card-foreground font-semibold text-lg">
                    {fundedProject.grant}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Upcoming Grant */}
          <Card className="tech-card border-secondary/20 bg-gradient-card group hover:glow-effect">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-secondary" />
                  <Badge className="bg-secondary text-secondary-foreground">
                    Upcoming Grant
                  </Badge>
                </div>
                <DollarSign className="h-8 w-8 text-tech-green" />
              </div>
              <CardTitle className="text-2xl leading-tight group-hover:text-secondary transition-colors duration-300">
                {upcomingGrant.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-semibold text-muted-foreground">Agency:</span>
                    <p className="text-card-foreground font-medium">{upcomingGrant.agency}</p>
                  </div>
                  <div>
                    <span className="font-semibold text-muted-foreground">Presentation:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Calendar className="h-3 w-3 text-secondary" />
                      <p className="text-card-foreground">{upcomingGrant.presentation}</p>
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold text-muted-foreground">Principal Investigator:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <User className="h-3 w-3 text-secondary" />
                      <p className="text-card-foreground font-medium">{upcomingGrant.pi}</p>
                    </div>
                  </div>
                  <div>
                    <span className="font-semibold text-muted-foreground">Co-Principal Investigator:</span>
                    <div className="flex items-center gap-2 mt-1">
                      <Users className="h-3 w-3 text-secondary" />
                      <p className="text-card-foreground font-medium">{upcomingGrant.copi}</p>
                    </div>
                  </div>
                </div>
                
                <div className="bg-secondary/10 p-4 rounded-lg border border-secondary/20">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="h-4 w-4 text-secondary" />
                    <span className="font-semibold text-secondary">Grant Amount</span>
                  </div>
                  <p className="text-card-foreground font-semibold text-lg">
                    {upcomingGrant.grant}
                  </p>
                </div>

                <Badge variant="outline" className="border-secondary text-secondary">
                  Status: {upcomingGrant.status}
                </Badge>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Advisory Committee */}
        <div className="max-w-4xl mx-auto mt-16">
          <Card className="tech-card bg-gradient-card">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl font-bold mb-4 text-primary">
                Advisory Committee
              </h3>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Currently under formation through active discussions with <span className="text-secondary font-semibold">Bosch</span>, <span className="text-secondary font-semibold">Funac</span>, and <span className="text-secondary font-semibold">Continental</span>. The committee will drive collaboration, guide student teams, and align research objectives with industry needs.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ResearchGrants;