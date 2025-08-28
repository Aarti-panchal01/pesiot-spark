import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simple form validation
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Please fill in all fields",
        description: "All fields are required to submit your message.",
        variant: "destructive",
      });
      return;
    }

    // Simulate form submission
    console.log('Form submitted:', formData);
    toast({
      title: "Message sent successfully!",
      description: "Thank you for your interest. We'll get back to you soon.",
    });
    
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section id="contact" className="py-24 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
            Get in Touch
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Ready to join our innovation journey? Have questions about our research or want to collaborate? We'd love to hear from you.
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="tech-card bg-gradient-card">
            <CardHeader>
              <CardTitle className="text-2xl text-primary flex items-center gap-3">
                <Send className="h-6 w-6 text-accent" />
                Send us a Message
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-card-foreground font-medium">
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="mt-2 border-border focus:ring-accent focus:border-accent"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email" className="text-card-foreground font-medium">
                    Email
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="mt-2 border-border focus:ring-accent focus:border-accent"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="message" className="text-card-foreground font-medium">
                    Message
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    placeholder="Ask us anything or express your interest to join..."
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="mt-2 border-border focus:ring-accent focus:border-accent resize-none"
                    required
                  />
                </div>

                <Button 
                  type="submit" 
                  className="w-full tech-button-primary group"
                  size="lg"
                >
                  Send Message
                  <Send className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="tech-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-accent">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-card-foreground mb-2">
                      Visit Our Lab
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      IoT Maker's Space<br />
                      PES University<br />
                      Electronics City Campus<br />
                      Bangalore, Karnataka 560100
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="tech-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-accent">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-card-foreground mb-2">
                      Email Us
                    </h3>
                    <div className="space-y-2 text-muted-foreground">
                      <p>Director: nm1418@pes.edu</p>
                      <p>General Inquiries: iot@pes.edu</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="tech-card">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="text-accent">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg text-card-foreground mb-2">
                      Call Us
                    </h3>
                    <p className="text-muted-foreground">
                      +91-80-XXXX-XXXX<br />
                      (Office Hours: Mon-Fri, 9:00 AM - 5:00 PM)
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Links */}
            <Card className="tech-card border-accent/20 bg-gradient-accent/5">
              <CardContent className="p-6 text-center">
                <h3 className="font-semibold text-lg text-card-foreground mb-4">
                  Join Our Community
                </h3>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" className="border-accent text-accent hover:bg-accent/10" asChild>
                    <a href="https://research.pes.edu" target="_blank" rel="noopener noreferrer">
                      PES Research
                    </a>
                  </Button>
                  <Button variant="outline" className="border-secondary text-secondary hover:bg-secondary/10" asChild>
                    <a href="https://pes.edu" target="_blank" rel="noopener noreferrer">
                      PES University
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;