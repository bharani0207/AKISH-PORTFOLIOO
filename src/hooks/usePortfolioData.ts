import { useQuery } from '@tanstack/react-query'
import { supabase } from '../lib/supabase'
import { PortfolioData, Certificate, Project, SkillLanguage, SkillTechnology } from '../types'

// Fallback static data
const fallbackPortfolioData: PortfolioData = {
  name: 'Akishwar',
  role: 'Full Stack Developer',
  email: 'akishwar@example.com',
  github: 'https://github.com/akishwar',
  linkedin: 'https://linkedin.com/in/akishwar',
  resume_url: 'https://example.com/resume.pdf',
  profile_photo_url: '',
  about: 'Passionate developer with expertise in AI, machine learning, and full-stack development.',
  skills: {
    languages: [
      { id: '1', name: 'Python', level: 'Expert', created_at: '' },
      { id: '2', name: 'JavaScript', level: 'Advanced', created_at: '' },
      { id: '3', name: 'TypeScript', level: 'Advanced', created_at: '' },
      { id: '4', name: 'SQL', level: 'Intermediate', created_at: '' },
      { id: '5', name: 'React', level: 'Advanced', created_at: '' },
    ],
    technologies: [
      { id: '1', name: 'React', level: 'Expert', created_at: '' },
      { id: '2', name: 'Tailwind CSS', level: 'Advanced', created_at: '' },
      { id: '3', name: 'PostgreSQL', level: 'Intermediate', created_at: '' },
      { id: '4', name: 'FastAPI', level: 'Intermediate', created_at: '' },
      { id: '5', name: 'Docker', level: 'Beginner', created_at: '' },
    ],
  },
  certificates: [
    {
      id: '1',
      title: 'Python for Everybody',
      issuer: 'Coursera',
      date: '2023',
      icon: '🐍',
      color: 'from-blue-500 to-cyan-500',
      certificate_url: 'https://example.com/cert1',
    },
    {
      id: '2',
      title: 'Google Cloud Skills Boost',
      issuer: 'Google',
      date: '2023',
      icon: '☁️',
      color: 'from-yellow-500 to-orange-500',
      certificate_url: 'https://example.com/cert2',
    },
    {
      id: '3',
      title: 'Machine Learning Specialization',
      issuer: 'Udemy',
      date: '2024',
      icon: '🤖',
      color: 'from-purple-500 to-blue-500',
      certificate_url: 'https://example.com/cert3',
    },
    {
      id: '4',
      title: 'IBM Data Science Professional',
      issuer: 'IBM',
      date: '2024',
      icon: '📊',
      color: 'from-cyan-500 to-blue-500',
      certificate_url: 'https://example.com/cert4',
    },
  ],
  projects: [
    {
      id: '1',
      title: 'AI Chatbot',
      description: 'An intelligent chatbot built with GPT-3.5 and Node.js for natural language conversations',
      tags: ['AI', 'Node.js', 'GPT'],
      icon: '💬',
      color: 'from-blue-500 to-purple-500',
      project_url: 'https://github.com/akishwar/ai-chatbot',
    },
    {
      id: '2',
      title: 'Portfolio Website',
      description: 'A responsive portfolio website built with React and Tailwind CSS',
      tags: ['React', 'Tailwind', 'Vite'],
      icon: '🎨',
      color: 'from-pink-500 to-rose-500',
      project_url: 'https://github.com/akishwar/portfolio',
    },
    {
      id: '3',
      title: 'Legal Assistant AI',
      description: 'AI-powered legal document analyzer and assistant',
      tags: ['AI', 'Python', 'Flask'],
      icon: '⚖️',
      color: 'from-indigo-500 to-purple-500',
      project_url: 'https://github.com/akishwar/legal-ai',
    },
    {
      id: '4',
      title: 'Gardening Advisor AI',
      description: 'Personalized gardening recommendations using machine learning',
      tags: ['ML', 'Python', 'TensorFlow'],
      icon: '🌱',
      color: 'from-green-500 to-emerald-500',
      project_url: 'https://github.com/akishwar/gardening-ai',
    },
  ],
}

export function usePortfolioData() {
  return useQuery({
    queryKey: ['portfolio-data'],
    queryFn: async (): Promise<PortfolioData> => {
      const resumeUrl = import.meta.env.VITE_RESUME_URL || fallbackPortfolioData.resume_url

      try {
        // Fetch all data in parallel
        const [certificatesRes, projectsRes, languagesRes, technologiesRes, adminSettingsRes] = await Promise.all([
          supabase.from('certificates').select('*').order('created_at', { ascending: false }),
          supabase.from('projects').select('*').order('created_at', { ascending: false }),
          supabase.from('skills_languages').select('*').order('created_at', { ascending: false }),
          supabase.from('skills_technologies').select('*').order('created_at', { ascending: false }),
          supabase
            .from('admin_settings')
            .select('profile_photo_url')
            .order('last_updated', { ascending: false })
            .limit(1)
            .maybeSingle(),
        ])

        // Check for errors
        if (certificatesRes.error || projectsRes.error || languagesRes.error || technologiesRes.error) {
          console.warn('Error fetching portfolio data, using fallback')
          return fallbackPortfolioData
        }

        const profilePhotoUrl = adminSettingsRes.error
          ? fallbackPortfolioData.profile_photo_url
          : (adminSettingsRes.data?.profile_photo_url || fallbackPortfolioData.profile_photo_url)

        return {
          ...fallbackPortfolioData,
          resume_url: resumeUrl,
          profile_photo_url: profilePhotoUrl,
          certificates: (certificatesRes.data as Certificate[]) || fallbackPortfolioData.certificates,
          projects: (projectsRes.data as Project[]) || fallbackPortfolioData.projects,
          skills: {
            languages: (languagesRes.data as SkillLanguage[]) || fallbackPortfolioData.skills.languages,
            technologies: (technologiesRes.data as SkillTechnology[]) || fallbackPortfolioData.skills.technologies,
          },
        }
      } catch (error) {
        console.error('Error fetching portfolio data:', error)
        return fallbackPortfolioData
      }
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
    gcTime: 1000 * 60 * 10, // 10 minutes
  })
}
