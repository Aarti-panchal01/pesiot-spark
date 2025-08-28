import { Card, CardContent } from "@/components/ui/card";
import { Cpu, Wifi, Cloud, Database, CircuitBoard, Zap } from "lucide-react";

const About = () => {
  const workAreas = [
    {
      icon: <Cpu className="h-8 w-8" />,
      title: "VLSI Interfaces for Sensors",
      description: "Advanced semiconductor design for sensor systems"
    },
    {
      icon: <CircuitBoard className="h-8 w-8" />,
      title: "Capacitive & Resistive Sensor Design",
      description: "Innovative sensing technologies and methodologies"
    },
    {
      icon: <Wifi className="h-8 w-8" />,
      title: "Wired & Wireless Integration",
      description: "Seamless connectivity solutions for IoT devices"
    },
    {
      icon: <Cloud className="h-8 w-8" />,
      title: "Cloud Computing for IoT",
      description: "Scalable cloud-based IoT system architectures"
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "Sensor Data Analysis",
      description: "Advanced software for data processing and control"
    },
    {
      icon: <Zap className="h-8 w-8" />,
      title: "Board Designing & Sensors",
      description: "Complete PCB design and sensor integration solutions"
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        {/* About Section */}
        <div className="max-w-4xl mx-auto text-center mb-20 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-primary">
            About the Center
          </h2>
          <p className="text-xl leading-relaxed text-muted-foreground">
            The <span className="text-secondary font-semibold">IoT Maker's Space</span> is a Center of Excellence at PES University focused on research and innovation in sensor design, hardware interfacing, and wireless communication systems. The center provides students with hands-on experience in developing PCB circuits, interfacing devices with wired/wireless connectivity, and building full-stack IoT applications.
          </p>
        </div>

        {/* Nature of Work */}
        <div className="mb-20">
          <h3 className="text-3xl font-bold text-center mb-12 text-primary">
            Nature of Work
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {workAreas.map((area, index) => (
              <Card 
                key={index} 
                className="project-card group hover:glow-effect"
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4 flex justify-center text-accent group-hover:text-secondary transition-colors duration-300">
                    {area.icon}
                  </div>
                  <h4 className="font-semibold text-lg mb-3 text-card-foreground">
                    {area.title}
                  </h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {area.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Target Collaborations */}
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-8 text-primary">
            Target Collaborations
          </h3>
          <p className="text-lg mb-8 text-muted-foreground">
            We aim to build research partnerships with industry leaders such as:
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 mb-8">
            {['Bosch', 'Honeywell', 'Continental AG', 'Funac'].map((company, index) => (
              <div 
                key={index}
                className="bg-gradient-card px-8 py-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                <span className="text-xl font-semibold text-secondary">{company}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;