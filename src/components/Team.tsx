import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { User, Mail, ExternalLink, GraduationCap, Award } from "lucide-react";

const Team = () => {
  const teamMembers = [
    {
      name: "Dr. Shashidhar Tantry",
      title: "Director, IoT Maker's Space",
      designation: "Professor",
      email: "stantry@pes.edu",
      profile: "https://staff.pes.edu/nm1418/",
      researchInterests: ["Analog VLSI", "Device Modelling", "Circuit Optimization", "Biomedical Signal Processing", "Sensor Interface"],
      achievements: [
        "17+ years Industry Experience",
        "30+ Publications",
        "Senior IEEE Member",
        "PhD from Shizuoka University, Japan"
      ]
    },
    {
      name: "Dr. Ananda M",
      title: "Associate Professor",
      designation: "Associate Professor",
      email: "anandam@pes.edu", 
      profile: "https://staff.pes.edu/nm1435/",
      researchInterests: ["RF VLSI", "MIMO Communication", "FPGA", "Embedded Systems", "Robotics"],
      achievements: [
        "18+ years Teaching Experience",
        "PhD in RF Communication", 
        "13+ National & International Publications",
        "ARTPARK Grant Principal Investigator"
      ]
    },
    {
      name: "Lokesh L",
      title: "Assistant Professor",
      designation: "Assistant Professor",
      email: "lokeshl@pes.edu",
      profile: "https://staff.pes.edu/nm1426/",
      researchInterests: ["Analog VLSI Design", "Power Electronics", "Circuit Simulation", "Digital Electronics"],
      achievements: [
        "17+ years Teaching Experience",
        "MTech in Digital Electronics & Communication",
        "PhD Pursuing in Analog VLSI",
        "Multiple Conference Publications"
      ]
    }
  ];

  return (
    <section id="team" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Meet Our Team
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert faculty leading research and innovation in IoT and embedded systems
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {teamMembers.map((member, index) => (
            <Card key={index} className="project-card group h-full">
              <CardContent className="p-6">
                {/* Header */}
                <div className="text-center mb-6">
                  <div className="w-24 h-24 mx-auto mb-4 bg-gradient-accent rounded-full flex items-center justify-center shadow-lg">
                    <User className="h-12 w-12 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-card-foreground mb-2 group-hover:text-secondary transition-colors duration-300">
                    {member.name}
                  </h3>
                  <Badge 
                    className={index === 0 ? "bg-accent text-accent-foreground" : "bg-secondary text-secondary-foreground"}
                  >
                    {member.title}
                  </Badge>
                  <p className="text-sm text-muted-foreground mt-2">{member.designation}</p>
                </div>

                {/* Contact */}
                <div className="flex items-center gap-2 mb-4 text-sm">
                  <Mail className="h-4 w-4 text-accent" />
                  <span className="text-muted-foreground">{member.email}</span>
                </div>

                {/* Research Interests */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <GraduationCap className="h-4 w-4 text-secondary" />
                    <span className="font-semibold text-sm text-card-foreground">Research Interests</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {member.researchInterests.map((interest, idx) => (
                      <Badge 
                        key={idx} 
                        variant="outline" 
                        className="text-xs border-accent/30 text-accent hover:bg-accent/10"
                      >
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Achievements */}
                <div className="mb-6">
                  <div className="flex items-center gap-2 mb-3">
                    <Award className="h-4 w-4 text-tech-green" />
                    <span className="font-semibold text-sm text-card-foreground">Key Achievements</span>
                  </div>
                  <ul className="text-xs text-muted-foreground space-y-1">
                    {member.achievements.map((achievement, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <div className="w-1 h-1 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Profile Link */}
                <div className="pt-4 border-t border-border">
                  <a 
                    href={member.profile}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-accent hover:text-secondary transition-colors duration-300 text-sm font-medium"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Full Profile
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;