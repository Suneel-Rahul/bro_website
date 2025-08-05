import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Award, 
  Code, 
  Users, 
  Target,
  Linkedin,
  Mail,
  Calendar,
  MapPin,
  BookOpen,
  Lightbulb,
  Trophy
} from 'lucide-react';

const Founder = () => {
  const education = [
    {
      degree: 'Master of Computer Application (M.C.A.)',
      field: 'Computer Science & Engineering',
      institution: 'IMS Ghaziabad (UP)',
      year: '2019-2022',
      grade: 'CGPA: 8.2/10',
      color: 'from-blue-500 to-blue-600'
    },
    {
      degree: 'Bachelor of Science (B.Sc.)',
      field: 'Mathematics',
      institution: 'Kanpur University',
      year: '2015-2018',
      grade: 'CGPA: 6.0/10',
      color: 'from-purple-500 to-purple-600'
    },
    {
      degree: 'Senior Secondary (XII)',
      field: 'Science (PCM)',
      institution: 'Uttar Pradesh Board',
      year: '2015',
      grade: '80%',
      color: 'from-emerald-500 to-emerald-600'
    }
  ];

  const achievements = [
    {
      icon: Trophy,
      title: 'Young Entrepreneur Award',
      description: 'Recognized for innovative leadership in technology sector',
      year: '2023'
    },
    {
      icon: Award,
      title: 'Best Startup Founder',
      description: 'Delhi Startup Summit for exceptional business growth',
      year: '2022'
    },
    {
      icon: Code,
      title: 'Tech Innovation Excellence',
      description: 'For developing cutting-edge software solutions',
      year: '2021'
    },
    {
      icon: Users,
      title: 'Client Satisfaction Award',
      description: '100% client retention rate for 3 consecutive years',
      year: '2023'
    }
  ];

  const skills = [
    'Full-Stack Development',
    'Cloud Architecture',
    'AI/ML Implementation',
    'Team Leadership',
    'Project Management',
    'Business Strategy',
    'Client Relations',
    'Technical Consulting'
  ];

  const timeline = [
    {
      year: '2020',
      title: 'Founded Deeksha Infotech',
      description: 'Started the company with a vision to transform businesses through technology'
    },
    {
      year: '2021',
      title: 'First Major Contract',
      description: 'Secured partnership with leading e-commerce platform for mobile app development'
    },
    {
      year: '2022',
      title: 'Team Expansion',
      description: 'Grew from 3 to 15+ talented professionals across various domains'
    },
    {
      year: '2023',
      title: 'International Presence',
      description: 'Expanded services globally with clients from USA, Europe, and Asia'
    },
    {
      year: '2024',
      title: 'Innovation Lab',
      description: 'Launched dedicated R&D division focusing on AI and emerging technologies'
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_50%,rgba(59,130,246,0.1),transparent)] animate-pulse"></div>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(147,51,234,0.1),transparent)] animate-pulse delay-1000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-6 backdrop-blur-sm">
                <Users className="w-4 h-4 mr-2" />
                Meet Our Founder
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
                MR.Suneel <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Rajput</span>
              </h1>
              
              <div className="text-xl md:text-2xl text-blue-300 mb-4 font-medium">
                Founder & CEO, Deeksha Infotech Pvt Ltd.
              </div>
              
              <p className="text-lg text-gray-300 mb-8 leading-relaxed">
                Visionary technology leader with 7+ years of experience in software development 
                and business innovation. Passionate about leveraging cutting-edge technology 
                to solve complex business challenges and drive digital transformation.
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className="flex items-center text-gray-300">
                  <MapPin className="w-5 h-5 mr-2 text-blue-400" />
                  Ghaziabad, India
                </div>
                <div className="flex items-center text-gray-300">
                  <Calendar className="w-5 h-5 mr-2 text-blue-400" />
                  Founded in 2025
                </div>
              </div>

              <div className="flex space-x-4">
                <button className="flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:scale-105">
                  <Mail className="w-5 h-5 mr-2" />
                  Get in Touch
                </button>
                <button className="flex items-center px-6 py-3 border-2 border-white/20 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative w-80 h-80 mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse opacity-20"></div>
                <div className="absolute inset-2 bg-gradient-to-r from-blue-600 to-purple-700 rounded-full flex items-center justify-center">
                  <div className="w-64 h-64 bg-gray-200 rounded-full flex items-center justify-center">
                    <Users className="w-32 h-32 text-gray-400" />
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 text-blue-600 rounded-full text-sm font-medium mb-4">
              <GraduationCap className="w-4 h-4 mr-2" />
              Educational Background
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Academic Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A strong foundation in computer science and technology from premier institutions.
            </p>
          </motion.div>

          <div className="space-y-8">
            {education.map((edu, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
              >
                <div className="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
                  <div className={`w-16 h-16 bg-gradient-to-r ${edu.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <GraduationCap className="w-8 h-8 text-white" />
                  </div>
                  
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                      <h3 className="text-xl font-bold text-gray-900">{edu.degree}</h3>
                      <span className="text-blue-600 font-semibold">{edu.year}</span>
                    </div>
                    <p className="text-lg text-gray-700 mb-1">{edu.field}</p>
                    <p className="text-gray-600 mb-2">{edu.institution}</p>
                    <div className="inline-flex items-center px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                      <Trophy className="w-4 h-4 mr-1" />
                      {edu.grade}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center px-4 py-2 bg-purple-100 text-purple-600 rounded-full text-sm font-medium mb-4">
              <Target className="w-4 h-4 mr-2" />
              Entrepreneurial Journey
            </div>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              Building the Future
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From inception to innovation - the story of Deeksha Infotech's growth and impact.
            </p>
          </motion.div>

          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-0.5 bg-gradient-to-b from-blue-500 to-purple-600"></div>
            
            <div className="space-y-12">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100 hover:border-blue-200 transition-all duration-300">
                      <div className="text-2xl font-bold text-blue-600 mb-2">{item.year}</div>
                      <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                      <p className="text-gray-600">{item.description}</p>
                    </div>
                  </div>
                  
                  <div className="relative z-10 w-4 h-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full border-4 border-white shadow-lg"></div>
                  
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Achievements */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-4 py-2 bg-emerald-100 text-emerald-600 rounded-full text-sm font-medium mb-6">
                <Lightbulb className="w-4 h-4 mr-2" />
                Core Expertise
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Skills & Specializations</h3>
              
              <div className="grid grid-cols-2 gap-4">
                {skills.map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:transform hover:scale-105"
                  >
                    <div className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="font-medium text-gray-800">{skill}</span>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <div className="inline-flex items-center px-4 py-2 bg-orange-100 text-orange-600 rounded-full text-sm font-medium mb-6">
                <Award className="w-4 h-4 mr-2" />
                Recognition & Awards
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-8">Achievements</h3>
              
              <div className="space-y-6">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    viewport={{ once: true }}
                    className="group bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:transform hover:scale-105"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <achievement.icon className="w-6 h-6 text-white" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-lg font-bold text-gray-900">{achievement.title}</h4>
                          <span className="text-sm font-medium text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                            {achievement.year}
                          </span>
                        </div>
                        <p className="text-gray-600">{achievement.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Vision Statement */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="inline-flex items-center px-4 py-2 bg-white/10 rounded-full text-sm font-medium mb-6 backdrop-blur-sm">
              <BookOpen className="w-4 h-4 mr-2" />
              Vision & Mission
            </div>
            <h2 className="text-3xl md:text-5xl font-bold mb-8">
              "Empowering businesses through innovative technology solutions"
            </h2>
            <p className="text-xl leading-relaxed max-w-4xl mx-auto mb-8 opacity-90">
              My vision is to bridge the gap between cutting-edge technology and practical business solutions. 
              At Deeksha Infotech, we don't just build software - we craft digital experiences that transform 
              how businesses operate, grow, and succeed in the digital age. Every project is an opportunity 
              to make a meaningful impact on our clients' journey toward digital excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-blue-600 font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 transform hover:scale-105">
                Let's Collaborate
              </button>
              <button className="px-8 py-4 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-all duration-300 backdrop-blur-sm">
                Download Resume
              </button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Founder;