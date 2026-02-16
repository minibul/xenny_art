import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import foxImage from '../assets/33d0d25632cc3f3b2a85578d53da7123712f2c6f.png';

export function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <section id="contact" className="py-20 px-6" style={{ backgroundColor: '#1E0033' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl mb-4 text-center text-[#8B89FF]">
          Let's Create Together
        </h2>
        
        <p className="text-center text-white/80 mb-12 text-base max-w-2xl mx-auto">
          Have a project in mind? I'd love to hear about it! Whether you need illustrations for a children's book, 
          character designs, or any other creative work, let's discuss how we can bring your vision to life.
        </p>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center md:justify-end">
            <img 
              src={foxImage} 
              alt="Colorful fox illustration" 
              className="w-full max-w-sm h-auto"
            />
          </div>
          
          <div className="flex justify-end">
            <div className="bg-white rounded-2xl p-8 shadow-xl border border-border w-full max-w-sm">
              <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-black">Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-2 border-2 border-[var(--creative-teal)]/20 focus:border-[#8B89FF] rounded-xl"
                />
              </div>
              
              <div>
                <Label htmlFor="email" className="text-black">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-2 border-2 border-[var(--creative-teal)]/20 focus:border-[#8B89FF] rounded-xl"
                />
              </div>
              
              <div>
                <Label htmlFor="message" className="text-black">Message</Label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="mt-2 border-2 border-[var(--creative-teal)]/20 focus:border-[#8B89FF] rounded-xl resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              
              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-[var(--creative-teal)] to-[var(--creative-green)] hover:from-[var(--creative-green)] hover:to-[var(--creative-teal)] text-white h-12 rounded-xl transition-all duration-300 transform hover:scale-105"
              >
                Send Message
              </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}