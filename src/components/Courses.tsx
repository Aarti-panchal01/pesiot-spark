import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Calendar, Users, Award } from "lucide-react";

const Courses = () => {
  const courses = [
    {
      title: "IoT and Applications",
      type: "Course",
      description: "Comprehensive introduction to Internet of Things technologies and real-world applications",
      icon: <BookOpen className="h-6 w-6" />
    },
    {
      title: "Linear Integrated Circuits (LIC)",
      type: "Course", 
      description: "Advanced study of analog circuits and linear integrated circuit design principles",
      icon: <BookOpen className="h-6 w-6" />
    },
    {
      title: "PMIC Design",
      type: "Summer Program",
      description: "Power Management IC design fundamentals and practical applications",
      icon: <Award className="h-6 w-6" />
    },
    {
      title: "PCB Design",
      type: "Summer Program",
      description: "Printed Circuit Board design methodology and industry best practices",
      icon: <Award className="h-6 w-6" />
    }
  ];

  const upcomingEvents = [
    {
      title: "Power Supply & PCB Design Workshop",
      target: "2nd Semester Students",
      icon: <Users className="h-6 w-6" />,
      status: "Upcoming"
    },
    {
      title: "Sensors and IoT Hackathon",
      target: "All Students",
      icon: <Calendar className="h-6 w-6" />,
      status: "Upcoming"
    }
  ];

  return (
    <section id="courses" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Courses & Workshops
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive learning programs designed to build expertise in IoT, embedded systems, and circuit design
          </p>
        </div>

        {/* Courses Offered */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-center mb-12 text-secondary">
            Courses Offered
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <Card key={index} className="project-card group">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-accent group-hover:text-secondary transition-colors duration-300 mt-1">
                      {course.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h4 className="text-xl font-semibold text-card-foreground">
                          {course.title}
                        </h4>
                        <Badge 
                          variant={course.type === 'Course' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {course.type}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {course.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <h3 className="text-3xl font-bold text-center mb-12 text-secondary">
            Upcoming Events
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {upcomingEvents.map((event, index) => (
              <Card key={index} className="project-card group border-accent/20">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="text-accent group-hover:text-secondary transition-colors duration-300 mt-1">
                      {event.icon}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <h4 className="text-lg font-semibold text-card-foreground">
                          {event.title}
                        </h4>
                        <Badge variant="outline" className="text-xs border-accent text-accent">
                          {event.status}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground">
                        Target: <span className="text-secondary font-medium">{event.target}</span>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Courses;