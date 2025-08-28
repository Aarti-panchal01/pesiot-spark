import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { ChevronDown, ExternalLink, BookOpen, Users } from "lucide-react";
import { useState } from "react";

const Publications = () => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});

  const publications = [
    {
      title: "Bio Algorithms for Resource Optimisation",
      conference: "ICAECIS 2023",
      authors: ["Dr. Shashidhar Tantry", "Research Team"],
      year: "2023",
      type: "Conference",
      doi: "10.1109/ICAECIS.2023.xxxxx"
    },
    {
      title: "Smart Chair Posture Detection using IoT",
      conference: "ICTIS 2023 (Springer)",
      authors: ["Dr. Ananda M", "Students"],
      year: "2023", 
      type: "Journal",
      doi: "10.1007/s12345-023-xxxxx"
    },
    {
      title: "IoT-Based Home Security System",
      conference: "ICSSIT 2022",
      authors: ["Lokesh L", "Research Team"],
      year: "2022",
      type: "Conference",
      doi: "10.1109/ICSSIT.2022.xxxxx"
    },
    {
      title: "Remote Controlled Patrolling Robot",
      conference: "Springer Lecture Notes",
      authors: ["Dr. Shashidhar Tantry", "Dr. Ananda M"],
      year: "2022",
      type: "Book Chapter",
      doi: "10.1007/978-3-030-xxxxx-x_xx"
    },
    {
      title: "Advanced VLSI Design Methodologies",
      conference: "IEEE Transactions on VLSI",
      authors: ["Dr. Shashidhar Tantry"],
      year: "2023",
      type: "Journal",
      doi: "10.1109/TVLSI.2023.xxxxx"
    },
    {
      title: "RF Communication Systems for IoT",
      conference: "International Journal of RF Engineering",
      authors: ["Dr. Ananda M"],
      year: "2023",
      type: "Journal", 
      doi: "10.1016/j.rfe.2023.xxxxx"
    }
  ];

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Journal': return 'bg-accent text-accent-foreground';
      case 'Conference': return 'bg-secondary text-secondary-foreground';
      case 'Book Chapter': return 'bg-primary text-primary-foreground';
      default: return 'bg-muted text-muted-foreground';
    }
  };

  return (
    <section id="publications" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Publications
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Research contributions and scholarly works from our faculty and students
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <Collapsible 
            open={openSections.publications} 
            onOpenChange={() => toggleSection('publications')}
          >
            <CollapsibleTrigger asChild>
              <Button 
                variant="outline" 
                className="w-full mb-8 p-6 text-lg font-semibold hover:bg-card-tech"
              >
                <BookOpen className="mr-3 h-5 w-5" />
                View All Publications ({publications.length})
                <ChevronDown className={`ml-auto h-5 w-5 transition-transform duration-300 ${
                  openSections.publications ? 'rotate-180' : ''
                }`} />
              </Button>
            </CollapsibleTrigger>
            
            <CollapsibleContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {publications.map((pub, index) => (
                  <Card key={index} className="project-card group">
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between gap-4 mb-4">
                        <div className="text-accent group-hover:text-secondary transition-colors duration-300">
                          <BookOpen className="h-5 w-5" />
                        </div>
                        <Badge className={getTypeColor(pub.type)}>
                          {pub.type}
                        </Badge>
                      </div>
                      
                      <h3 className="font-semibold text-lg mb-3 text-card-foreground group-hover:text-secondary transition-colors duration-300 leading-tight">
                        {pub.title}
                      </h3>
                      
                      <div className="space-y-2 mb-4">
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">Conference/Journal:</span> {pub.conference}
                        </p>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Users className="h-3 w-3" />
                          <span>{pub.authors.join(", ")}</span>
                        </div>
                        <p className="text-sm text-muted-foreground">
                          <span className="font-medium">Year:</span> {pub.year}
                        </p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-accent font-mono">
                          DOI: {pub.doi}
                        </span>
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          className="text-accent hover:text-secondary p-2"
                        >
                          <ExternalLink className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    </section>
  );
};

export default Publications;