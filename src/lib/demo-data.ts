import type { Profile, Course, Section, Lesson, Review, Category, SubCategory, Conversation, Message, Enrollment, PlatformConfig } from './types'

export const isDemoMode = () => {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
  return !supabaseUrl || supabaseUrl === '' || supabaseUrl.includes('placeholder')
}

export const demoUser = {
  id: 'demo-user-id',
  email: 'demo@aicourses.com',
  created_at: new Date().toISOString(),
}

export const demoProfile: Profile = {
  id: 'demo-user-id',
  created_at: '2025-06-01T00:00:00Z',
  email: 'demo@aicourses.com',
  first_name: 'Eleanor',
  last_name: 'Whitfield',
  full_name: 'Eleanor Whitfield',
  avatar_url: null,
  role: 'instructor',
  bio: 'AI researcher and educator with 10 years of experience in machine learning and neural network architectures. Passionate about making complex topics accessible.',
  expertise: 'Artificial Intelligence, Machine Learning, Data Science',
  social_links: { twitter: 'eleanor_ai', linkedin: 'eleanorwhitfield', website: 'eleanorwhitfield.com' },
  is_stripe_seller: true,
  courses_purchased: ['course-3', 'course-5'],
  wishlist: ['course-6'],
}

// Other instructors/users
const instructorProfiles: Profile[] = [
  {
    id: 'instructor-2',
    created_at: '2025-04-10T00:00:00Z',
    email: 'marcus@example.com',
    first_name: 'Marcus',
    last_name: 'Chen',
    full_name: 'Marcus Chen',
    avatar_url: null,
    role: 'instructor',
    bio: 'Full-stack developer and cloud architect with expertise in scalable systems.',
    expertise: 'Web Development, Cloud Computing, DevOps',
    social_links: null,
    is_stripe_seller: true,
    courses_purchased: [],
    wishlist: [],
  },
  {
    id: 'instructor-3',
    created_at: '2025-05-20T00:00:00Z',
    email: 'sofia@example.com',
    first_name: 'Sofia',
    last_name: 'Alvarez',
    full_name: 'Sofia Alvarez',
    avatar_url: null,
    role: 'instructor',
    bio: 'UX designer and design thinking advocate. Former lead designer at a Fortune 500 company.',
    expertise: 'UX Design, Product Design, Design Thinking',
    social_links: null,
    is_stripe_seller: true,
    courses_purchased: [],
    wishlist: [],
  },
]

const studentProfiles: Profile[] = [
  {
    id: 'student-1',
    created_at: '2025-09-01T00:00:00Z',
    email: 'james@example.com',
    first_name: 'James',
    last_name: 'Park',
    full_name: 'James Park',
    avatar_url: null,
    role: 'student',
    bio: null,
    expertise: null,
    social_links: null,
    is_stripe_seller: false,
    courses_purchased: ['course-1', 'course-2'],
    wishlist: ['course-4'],
  },
  {
    id: 'student-2',
    created_at: '2025-10-15T00:00:00Z',
    email: 'amara@example.com',
    first_name: 'Amara',
    last_name: 'Osei',
    full_name: 'Amara Osei',
    avatar_url: null,
    role: 'student',
    bio: null,
    expertise: null,
    social_links: null,
    is_stripe_seller: false,
    courses_purchased: ['course-1'],
    wishlist: ['course-3', 'course-5'],
  },
  {
    id: 'student-3',
    created_at: '2026-01-05T00:00:00Z',
    email: 'leo@example.com',
    first_name: 'Leo',
    last_name: 'Bianchi',
    full_name: 'Leo Bianchi',
    avatar_url: null,
    role: 'student',
    bio: null,
    expertise: null,
    social_links: null,
    is_stripe_seller: false,
    courses_purchased: [],
    wishlist: [],
  },
]

export const adminDemoUsers: Profile[] = [
  demoProfile,
  ...instructorProfiles,
  ...studentProfiles,
]

// Categories
export const demoCategories: Category[] = [
  { id: 'cat-1', name: 'Artificial Intelligence', slug: 'artificial-intelligence', icon: 'Brain', course_count: 3 },
  { id: 'cat-2', name: 'Web Development', slug: 'web-development', icon: 'Code', course_count: 2 },
  { id: 'cat-3', name: 'Design', slug: 'design', icon: 'Palette', course_count: 1 },
  { id: 'cat-4', name: 'Data Science', slug: 'data-science', icon: 'BarChart3', course_count: 1 },
  { id: 'cat-5', name: 'Business', slug: 'business', icon: 'Briefcase', course_count: 0 },
  { id: 'cat-6', name: 'Photography', slug: 'photography', icon: 'Camera', course_count: 0 },
]

export const demoSubCategories: SubCategory[] = [
  { id: 'sub-1', name: 'Machine Learning', slug: 'machine-learning', category_id: 'cat-1', course_count: 2 },
  { id: 'sub-2', name: 'Deep Learning', slug: 'deep-learning', category_id: 'cat-1', course_count: 1 },
  { id: 'sub-3', name: 'Natural Language Processing', slug: 'nlp', category_id: 'cat-1', course_count: 0 },
  { id: 'sub-4', name: 'Frontend', slug: 'frontend', category_id: 'cat-2', course_count: 1 },
  { id: 'sub-5', name: 'Backend', slug: 'backend', category_id: 'cat-2', course_count: 1 },
  { id: 'sub-6', name: 'UX/UI Design', slug: 'ux-ui-design', category_id: 'cat-3', course_count: 1 },
  { id: 'sub-7', name: 'Data Analysis', slug: 'data-analysis', category_id: 'cat-4', course_count: 1 },
]

// Sections & Lessons
const course1Sections: Section[] = [
  {
    id: 'sec-1-1', created_at: '2025-07-01T00:00:00Z', course_id: 'course-1', name: 'Foundations of Machine Learning', description: 'Core concepts and mathematical foundations', order: 1,
    lessons: [
      { id: 'les-1-1-1', created_at: '2025-07-01T00:00:00Z', section_id: 'sec-1-1', name: 'What is Machine Learning?', description: 'An introduction to the field and its applications', info: null, duration_seconds: 720, duration_text: '12:00', video_file_url: null, video_file_source: null, order: 1, is_preview: true },
      { id: 'les-1-1-2', created_at: '2025-07-01T00:00:00Z', section_id: 'sec-1-1', name: 'Supervised vs Unsupervised Learning', description: 'Understanding the two paradigms', info: null, duration_seconds: 960, duration_text: '16:00', video_file_url: null, video_file_source: null, order: 2, is_preview: false },
      { id: 'les-1-1-3', created_at: '2025-07-01T00:00:00Z', section_id: 'sec-1-1', name: 'Linear Algebra for ML', description: 'Essential mathematical concepts', info: null, duration_seconds: 1320, duration_text: '22:00', video_file_url: null, video_file_source: null, order: 3, is_preview: false },
    ],
  },
  {
    id: 'sec-1-2', created_at: '2025-07-01T00:00:00Z', course_id: 'course-1', name: 'Regression & Classification', description: 'Building predictive models', order: 2,
    lessons: [
      { id: 'les-1-2-1', created_at: '2025-07-01T00:00:00Z', section_id: 'sec-1-2', name: 'Linear Regression Deep Dive', description: 'From simple to multiple regression', info: null, duration_seconds: 1080, duration_text: '18:00', video_file_url: null, video_file_source: null, order: 1, is_preview: false },
      { id: 'les-1-2-2', created_at: '2025-07-01T00:00:00Z', section_id: 'sec-1-2', name: 'Logistic Regression & Decision Boundaries', description: null, info: null, duration_seconds: 900, duration_text: '15:00', video_file_url: null, video_file_source: null, order: 2, is_preview: false },
      { id: 'les-1-2-3', created_at: '2025-07-01T00:00:00Z', section_id: 'sec-1-2', name: 'Model Evaluation Metrics', description: 'Accuracy, precision, recall, and F1', info: null, duration_seconds: 840, duration_text: '14:00', video_file_url: null, video_file_source: null, order: 3, is_preview: false },
    ],
  },
  {
    id: 'sec-1-3', created_at: '2025-07-01T00:00:00Z', course_id: 'course-1', name: 'Advanced Topics', description: 'Neural networks and beyond', order: 3,
    lessons: [
      { id: 'les-1-3-1', created_at: '2025-07-01T00:00:00Z', section_id: 'sec-1-3', name: 'Introduction to Neural Networks', description: null, info: null, duration_seconds: 1200, duration_text: '20:00', video_file_url: null, video_file_source: null, order: 1, is_preview: false },
      { id: 'les-1-3-2', created_at: '2025-07-01T00:00:00Z', section_id: 'sec-1-3', name: 'Capstone Project: Build a Classifier', description: 'Put it all together', info: null, duration_seconds: 1800, duration_text: '30:00', video_file_url: null, video_file_source: null, order: 2, is_preview: false },
    ],
  },
]

// Courses
export const demoCourses: Course[] = [
  {
    id: 'course-1',
    created_at: '2025-07-01T00:00:00Z',
    creator_id: 'demo-user-id',
    creator: demoProfile,
    name: 'Machine Learning Fundamentals',
    headline: 'Master the foundations of ML from theory to practice',
    description: 'A comprehensive journey through machine learning, from mathematical foundations to building real-world models. This course is designed for curious minds who want to understand not just the "how" but the "why" behind every algorithm.',
    price: 89.99,
    is_free: false,
    category_id: 'cat-1',
    subcategory_id: 'sub-1',
    category: demoCategories[0],
    subcategory: demoSubCategories[0],
    rating: 4.8,
    review_count: 127,
    enrollment_count: 1450,
    requirements: ['Basic Python knowledge', 'High school mathematics', 'Curiosity and dedication'],
    what_you_learn: ['Understand core ML algorithms', 'Build predictive models from scratch', 'Evaluate and optimize model performance', 'Apply ML to real-world datasets'],
    promo_video_url: null,
    promo_video_source: null,
    thumbnail_url: null,
    status: 'verified',
    sections: course1Sections,
    level: 'intermediate',
    language: 'English',
    duration_total: '8h 30m',
    lesson_count: 8,
  },
  {
    id: 'course-2',
    created_at: '2025-08-15T00:00:00Z',
    creator_id: 'demo-user-id',
    creator: demoProfile,
    name: 'Deep Learning with PyTorch',
    headline: 'Build neural networks that see, read, and understand',
    description: 'Dive deep into neural network architectures using PyTorch. From CNNs to transformers, learn to build state-of-the-art models for computer vision and natural language processing.',
    price: 129.99,
    is_free: false,
    category_id: 'cat-1',
    subcategory_id: 'sub-2',
    category: demoCategories[0],
    subcategory: demoSubCategories[1],
    rating: 4.9,
    review_count: 89,
    enrollment_count: 920,
    requirements: ['Machine Learning Fundamentals (recommended)', 'Python proficiency', 'Basic calculus'],
    what_you_learn: ['Build CNNs for image recognition', 'Implement RNNs and Transformers', 'Train models on GPU', 'Deploy models to production'],
    promo_video_url: null,
    promo_video_source: null,
    thumbnail_url: null,
    status: 'verified',
    sections: [],
    level: 'advanced',
    language: 'English',
    duration_total: '12h 15m',
    lesson_count: 14,
  },
  {
    id: 'course-3',
    created_at: '2025-09-10T00:00:00Z',
    creator_id: 'instructor-2',
    creator: instructorProfiles[0],
    name: 'Modern React & Next.js',
    headline: 'Build production-ready web applications with React 19 and Next.js 15',
    description: 'Learn to build fast, scalable web applications using the latest React and Next.js features. Server components, streaming, and the App Router demystified.',
    price: 79.99,
    is_free: false,
    category_id: 'cat-2',
    subcategory_id: 'sub-4',
    category: demoCategories[1],
    subcategory: demoSubCategories[3],
    rating: 4.7,
    review_count: 203,
    enrollment_count: 2100,
    requirements: ['JavaScript fundamentals', 'HTML & CSS basics', 'Command line familiarity'],
    what_you_learn: ['React 19 Server Components', 'Next.js App Router architecture', 'Full-stack development patterns', 'Deploy to production on Vercel'],
    promo_video_url: null,
    promo_video_source: null,
    thumbnail_url: null,
    status: 'verified',
    sections: [],
    level: 'intermediate',
    language: 'English',
    duration_total: '10h 45m',
    lesson_count: 12,
  },
  {
    id: 'course-4',
    created_at: '2025-10-01T00:00:00Z',
    creator_id: 'instructor-2',
    creator: instructorProfiles[0],
    name: 'Cloud Architecture with AWS',
    headline: 'Design resilient, scalable cloud systems from the ground up',
    description: 'A comprehensive guide to building production infrastructure on AWS. Learn to design systems that scale, are fault-tolerant, and cost-effective.',
    price: 99.99,
    is_free: false,
    category_id: 'cat-2',
    subcategory_id: 'sub-5',
    category: demoCategories[1],
    subcategory: demoSubCategories[4],
    rating: 4.6,
    review_count: 64,
    enrollment_count: 580,
    requirements: ['Basic networking concepts', 'Linux command line', 'Any programming language'],
    what_you_learn: ['AWS core services mastery', 'Infrastructure as Code with Terraform', 'CI/CD pipeline design', 'Cost optimization strategies'],
    promo_video_url: null,
    promo_video_source: null,
    thumbnail_url: null,
    status: 'verified',
    sections: [],
    level: 'intermediate',
    language: 'English',
    duration_total: '9h 20m',
    lesson_count: 10,
  },
  {
    id: 'course-5',
    created_at: '2025-11-20T00:00:00Z',
    creator_id: 'instructor-3',
    creator: instructorProfiles[1],
    name: 'UX Design Masterclass',
    headline: 'From user research to high-fidelity prototypes',
    description: 'A complete UX design curriculum covering research methods, wireframing, prototyping, and usability testing. Build a portfolio-ready case study by the end.',
    price: 0,
    is_free: true,
    category_id: 'cat-3',
    subcategory_id: 'sub-6',
    category: demoCategories[2],
    subcategory: demoSubCategories[5],
    rating: 4.5,
    review_count: 312,
    enrollment_count: 4200,
    requirements: ['No prior design experience needed', 'Access to Figma (free)'],
    what_you_learn: ['Conduct effective user research', 'Create wireframes and prototypes', 'Run usability testing sessions', 'Build a portfolio case study'],
    promo_video_url: null,
    promo_video_source: null,
    thumbnail_url: null,
    status: 'verified',
    sections: [],
    level: 'beginner',
    language: 'English',
    duration_total: '7h 00m',
    lesson_count: 9,
  },
  {
    id: 'course-6',
    created_at: '2026-01-10T00:00:00Z',
    creator_id: 'demo-user-id',
    creator: demoProfile,
    name: 'Data Analysis with Python',
    headline: 'Transform raw data into actionable insights',
    description: 'Learn to clean, analyze, and visualize data using pandas, matplotlib, and seaborn. Perfect for aspiring data analysts and scientists.',
    price: 69.99,
    is_free: false,
    category_id: 'cat-4',
    subcategory_id: 'sub-7',
    category: demoCategories[3],
    subcategory: demoSubCategories[6],
    rating: 0,
    review_count: 0,
    enrollment_count: 0,
    requirements: ['Basic Python knowledge'],
    what_you_learn: ['Data manipulation with pandas', 'Statistical analysis techniques', 'Data visualization best practices', 'Exploratory data analysis workflow'],
    promo_video_url: null,
    promo_video_source: null,
    thumbnail_url: null,
    status: 'pending',
    sections: [],
    level: 'beginner',
    language: 'English',
    duration_total: '6h 30m',
    lesson_count: 8,
  },
]

export const demoReviews: Review[] = [
  { id: 'rev-1', created_at: '2025-09-15T00:00:00Z', course_id: 'course-1', user_id: 'student-1', user: studentProfiles[0], body: 'Excellent course. The mathematical foundations section was particularly well explained. Eleanor has a gift for making complex topics feel approachable.', rating: 5 },
  { id: 'rev-2', created_at: '2025-10-02T00:00:00Z', course_id: 'course-1', user_id: 'student-2', user: studentProfiles[1], body: 'Very thorough coverage of the fundamentals. I appreciated the hands-on exercises after each section. Would recommend to anyone starting their ML journey.', rating: 5 },
  { id: 'rev-3', created_at: '2025-11-10T00:00:00Z', course_id: 'course-1', user_id: 'student-3', user: studentProfiles[2], body: 'Good content overall. Some sections could use more practical examples, but the theory is solid.', rating: 4 },
  { id: 'rev-4', created_at: '2025-12-01T00:00:00Z', course_id: 'course-3', user_id: 'student-1', user: studentProfiles[0], body: 'Marcus breaks down Next.js concepts brilliantly. The section on Server Components was a revelation. Highly recommended for any React developer.', rating: 5 },
  { id: 'rev-5', created_at: '2026-01-05T00:00:00Z', course_id: 'course-5', user_id: 'student-2', user: studentProfiles[1], body: 'Amazing free resource. Sofia is clearly an expert and her teaching style is warm and encouraging. The portfolio project alone makes this worth it.', rating: 4 },
]

export const demoEnrollments: Enrollment[] = [
  { id: 'enr-1', created_at: '2025-09-05T00:00:00Z', user_id: 'demo-user-id', course_id: 'course-3', course: demoCourses[2], progress: 65, completed_lessons: ['les-3-1', 'les-3-2', 'les-3-3', 'les-3-4', 'les-3-5', 'les-3-6', 'les-3-7', 'les-3-8'], completed_at: null },
  { id: 'enr-2', created_at: '2025-12-01T00:00:00Z', user_id: 'demo-user-id', course_id: 'course-5', course: demoCourses[4], progress: 33, completed_lessons: ['les-5-1', 'les-5-2', 'les-5-3'], completed_at: null },
]

export const demoConversations: Conversation[] = [
  {
    id: 'conv-1',
    created_at: '2025-10-01T00:00:00Z',
    updated_at: '2026-01-28T14:30:00Z',
    participants: ['demo-user-id', 'student-1'],
    participant_profiles: [demoProfile, studentProfiles[0]],
    last_message: 'Thank you for the detailed explanation, Professor Whitfield!',
    unread_count: 0,
  },
  {
    id: 'conv-2',
    created_at: '2025-11-15T00:00:00Z',
    updated_at: '2026-02-01T09:15:00Z',
    participants: ['demo-user-id', 'student-2'],
    participant_profiles: [demoProfile, studentProfiles[1]],
    last_message: 'Could you recommend additional resources for the neural networks section?',
    unread_count: 1,
  },
]

export const demoMessages: Message[] = [
  { id: 'msg-1', created_at: '2025-10-01T10:00:00Z', conversation_id: 'conv-1', sender_id: 'student-1', sender: studentProfiles[0], body: 'Hi Professor Whitfield, I had a question about the gradient descent section. Could you clarify the learning rate scheduling?', is_read: true },
  { id: 'msg-2', created_at: '2025-10-01T11:30:00Z', conversation_id: 'conv-1', sender_id: 'demo-user-id', sender: demoProfile, body: 'Great question, James! Learning rate scheduling is about adjusting the step size during training. Start with a larger rate to make progress quickly, then reduce it as you approach the optimum. I recommend trying cosine annealing — it works well in practice.', is_read: true },
  { id: 'msg-3', created_at: '2026-01-28T14:30:00Z', conversation_id: 'conv-1', sender_id: 'student-1', sender: studentProfiles[0], body: 'Thank you for the detailed explanation, Professor Whitfield!', is_read: true },
  { id: 'msg-4', created_at: '2026-02-01T09:15:00Z', conversation_id: 'conv-2', sender_id: 'student-2', sender: studentProfiles[1], body: 'Could you recommend additional resources for the neural networks section?', is_read: false },
]

export const demoPlatformConfig: PlatformConfig = {
  id: 'config-1',
  platform_fee: 15,
  site_name: 'AI Courses',
  site_description: 'The Modern Lyceum — Where Mastery Begins',
}

// Claude AI demo responses
export const demoClaudeResponses: Record<string, string> = {
  default: `I'm running in demo mode, so I can't provide real AI assistance.

To enable full Claude AI functionality:
1. Get an API key from console.anthropic.com
2. Add it to your Vercel environment variables as ANTHROPIC_API_KEY
3. Redeploy your app

In the meantime, explore the platform — all features work in demo mode.`,

  course_advice: `**Personalized Learning Path**

Based on your current enrollments and progress, here's what I'd recommend:

1. **Complete "Modern React & Next.js"** — You're 65% through. The remaining sections on data fetching and deployment are crucial for real-world applications.

2. **Next: "Deep Learning with PyTorch"** — Given your ML foundations, this is the natural progression. It builds directly on concepts from your completed coursework.

3. **Consider: "Cloud Architecture with AWS"** — As you move toward deploying ML models, understanding cloud infrastructure becomes essential.

**Tip:** Dedicate 45 minutes daily rather than long weekend sessions. Consistent, focused study leads to deeper retention.

*This is sample output. Connect your Anthropic API key for real AI-powered recommendations.*`,

  instructor: `**Course Performance Insights**

Your courses are performing well:

- **Machine Learning Fundamentals** — 4.8★ rating with strong enrollment growth. Students particularly praise the mathematical foundations section.
- **Deep Learning with PyTorch** — Your highest-rated course at 4.9★. Consider creating a follow-up on generative models.

**Suggestions:**
- Add more interactive exercises to Section 2 of ML Fundamentals — student feedback indicates this is where engagement drops
- Consider offering a bundle discount for both AI courses
- Your average completion rate (72%) exceeds the platform average (58%)

*This is sample output. Connect your Anthropic API key for real analytics.*`,

  admin: `**Platform Health Report**

- 6 registered users across 3 roles (1 admin, 2 instructors, 3 students)
- 6 courses total: 5 verified, 1 pending approval
- Total enrollments: 9,250+ across all courses
- Platform revenue: $247,500 (estimated, at 15% commission)

**Action Items:**
- "Data Analysis with Python" awaits verification — review within 24 hours
- 1 unread message in the messaging system
- Consider featuring "UX Design Masterclass" on the landing page — highest enrollment count

*This is sample output. Connect your Anthropic API key for real platform analytics.*`,
}

export const getDemoClaudeResponse = (message: string): string => {
  const lower = message.toLowerCase()
  if (lower.includes('course') || lower.includes('learn') || lower.includes('recommend') || lower.includes('path')) {
    return demoClaudeResponses['course_advice']
  }
  if (lower.includes('instructor') || lower.includes('performance') || lower.includes('analytics') || lower.includes('student')) {
    return demoClaudeResponses['instructor']
  }
  if (lower.includes('admin') || lower.includes('platform') || lower.includes('revenue') || lower.includes('health')) {
    return demoClaudeResponses['admin']
  }
  return demoClaudeResponses['default']
}
